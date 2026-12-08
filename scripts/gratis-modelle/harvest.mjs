// Harvests the official model endpoints into a snapshot + a delta report.
// No LLM involved: this step only produces facts.
//
//   node harvest.mjs [--daten <dir>] --out <workdir>
//
// Writes <workdir>/snapshot.json and <workdir>/delta.md.
// Exit 0 on success, 2 when a core source is unreachable or unparseable — the
// runner must then abort without touching the page.

import { mkdirSync, writeFileSync, existsSync } from 'node:fs'
import path from 'node:path'
import {
  DATEN_DIR,
  DEFAULT_WORKDIR,
  QUELLEN,
  holeJson,
  liesDaten,
  openrouterEintrag,
  opencodeEintrag,
  nvidiaEintrag,
  parameterAusName,
} from './lib.mjs'

function argumente() {
  const args = process.argv.slice(2)
  const wert = (name) => {
    const i = args.indexOf(name)
    return i >= 0 ? args[i + 1] : undefined
  }
  return {
    daten: wert('--daten') ?? DATEN_DIR,
    out: wert('--out') ?? DEFAULT_WORKDIR,
  }
}

const { daten, out } = argumente()
const anbieterDaten = liesDaten('anbieter.json', daten)
if (!anbieterDaten) {
  console.error('harvest: anbieter.json fehlt unter', daten)
  process.exit(2)
}

const aktiv = anbieterDaten.anbieter.filter((a) => a.status !== 'ausgeschlossen')
const willQuelle = (schluessel) => aktiv.filter((a) => a.quelle_modelle === schluessel)

const snapshot = {
  erstellt: new Date().toISOString(),
  fehler: [],
  modelle: [],
  quellen_status: {},
}

for (const schluessel of Object.keys(QUELLEN)) {
  const nutzer = willQuelle(schluessel)
  if (nutzer.length === 0) {
    snapshot.quellen_status[schluessel] = 'nicht benoetigt'
    continue
  }
  try {
    const daten2 = await holeJson(QUELLEN[schluessel])
    const liste = Array.isArray(daten2) ? daten2 : (daten2.data ?? [])
    if (!Array.isArray(liste) || liste.length === 0) throw new Error('leere oder ungueltige Modellliste')
    const klassifizieren = schluessel === 'openrouter' ? openrouterEintrag : schluessel === 'opencode' ? opencodeEintrag : nvidiaEintrag
    let gratis = 0
    for (const modell of liste) {
      const eintrag = klassifizieren(modell)
      if (eintrag) {
        snapshot.modelle.push(eintrag)
        gratis++
      }
    }
    snapshot.quellen_status[schluessel] = `ok (${liste.length} Modelle, ${gratis} gratis)`
  } catch (fehler) {
    snapshot.fehler.push(`${schluessel}: ${fehler.message}`)
    snapshot.quellen_status[schluessel] = `fehler: ${fehler.message}`
  }
}

// OpenRouter endpoint stats: availability over the last 24 h per free model.
if (snapshot.quellen_status.openrouter?.startsWith('ok')) {
  const frei = snapshot.modelle.filter((m) => m.anbieter === 'openrouter')
  for (const modell of frei) {
    try {
      const d = await holeJson(`https://openrouter.ai/api/v1/models/${encodeURIComponent(modell.modell_id)}/endpoints`)
      const endpoint = (d.data?.endpoints ?? [])[0]
      if (endpoint && typeof endpoint.uptime_last_1d === 'number') {
        modell.uptime_24h = endpoint.uptime_last_1d
      }
    } catch {
      // Availability is optional; a failed lookup stays null ("k. A.").
    }
  }
}

// Parameter hints from Hugging Face, but only for models the curated catalog
// cannot already answer (bounded calls: new models only).
const katalog = liesDaten('katalog.json', daten) ?? { modelle: [] }
const bekannt = new Set(katalog.modelle?.map((m) => m.schluessel) ?? [])
const mitHf = snapshot.modelle.filter((m) => m.hf_id && !bekannt.has(m.schluessel))
for (const modell of mitHf.slice(0, 25)) {
  try {
    const repo = await holeJson(`https://huggingface.co/api/models/${modell.hf_id}`)
    const gesamt = repo.safetensors?.total
    if (typeof gesamt === 'number' && gesamt > 0) {
      modell.parameter_vorschlag = `${(gesamt / 1e9).toFixed(0)} B`
      modell.parameter_art = 'hf'
    }
  } catch {
    // Gated or missing repo: fall back to the name heuristic below.
  }
  if (!modell.parameter_vorschlag) {
    const rat = parameterAusName(modell.modell_id)
    if (rat) {
      modell.parameter_vorschlag = rat
      modell.parameter_art = 'name'
    }
  }
}

// Delta against the curated catalog.
const neu = []
const weg = []
const geaendert = []
for (const modell of snapshot.modelle) {
  const alt = katalog.modelle?.find((m) => m.schluessel === modell.schluessel)
  if (!alt) {
    neu.push(modell)
    continue
  }
  const differing = []
  if (alt.kontext && modell.kontext && alt.kontext !== modell.kontext) {
    differing.push(`Kontext ${alt.kontext} → ${modell.kontext}`)
  }
  if (alt.art && modell.art && alt.art !== modell.art) differing.push(`Art ${alt.art} → ${modell.art}`)
  if (differing.length > 0) geaendert.push(`${modell.schluessel}: ${differing.join('; ')}`)
}
const snapshotSchluessel = new Set(snapshot.modelle.map((m) => m.schluessel))
for (const modell of katalog.modelle ?? []) {
  if (modell.status !== 'weg' && !snapshotSchluessel.has(modell.schluessel)) {
    const provider = anbieterDaten.anbieter.find((a) => a.id === modell.anbieter)
    if (provider && provider.quelle_modelle !== 'kuratiert') weg.push(modell.schluessel)
  }
}

let delta = `# Gratis-Modelle — Delta ${snapshot.erstellt}\n\n`
delta += `Quellen: ${Object.entries(snapshot.quellen_status).map(([k, v]) => `${k}=${v}`).join('; ')}\n\n`
delta += `## Neu (${neu.length})\n\n`
for (const m of neu) {
  delta += `- \`${m.schluessel}\` — ${m.name}, Kontext ${m.kontext ?? 'k. A.'}, Art ${m.art}`
  if (m.expiration) delta += `, läuft ab ${m.expiration}`
  if (m.parameter_vorschlag) delta += `, Parameter (Vorschlag, ${m.parameter_art}): ${m.parameter_vorschlag}`
  delta += '\n  Offizielle Beschreibung: ' + (m.beschreibung_offiziell || '—') + '\n'
}
delta += `\n## Weg (${weg.length})\n\n` + weg.map((s) => `- \`${s}\`\n`).join('')
delta += `\n## Geändert (${geaendert.length})\n\n` + geaendert.map((s) => `- ${s}\n`).join('')
delta += `\n## Fehler (${snapshot.fehler.length})\n\n` + snapshot.fehler.map((s) => `- ${s}\n`).join('')

mkdirSync(out, { recursive: true })
writeFileSync(path.join(out, 'snapshot.json'), JSON.stringify(snapshot, null, 2))
writeFileSync(path.join(out, 'delta.md'), delta)

if (snapshot.fehler.length > 0) {
  console.error('harvest: Kernquellen fehlgeschlagen —', snapshot.fehler.join(' | '))
  process.exit(2)
}
if (!existsSync(path.join(daten, 'anbieter.json'))) process.exit(2)
console.log(`harvest: ${snapshot.modelle.length} Gratis-Modelle — ${snapshot.quellen_status.openrouter ?? ''}; ${snapshot.quellen_status.opencode ?? ''}; ${snapshot.quellen_status.nvidia ?? ''}`)
console.log(`harvest: Delta nach ${out} (neu: ${neu.length}, weg: ${weg.length}, geändert: ${geaendert.length})`)

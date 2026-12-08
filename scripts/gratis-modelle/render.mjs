// Renders website/content/gratis-modelle.md from the harvest snapshot plus the
// curated data files. Deterministic by construction: sorted inputs, no dates
// beyond the snapshot's own date, no free text from sources.
//
//   node render.mjs [--snapshot <dir>] [--daten <dir>] [--out <file>]

import { readFileSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
import {
  DATEN_DIR,
  DEFAULT_WORKDIR,
  ZIEL_DATEI,
  ABSCHNITTE,
  liesDaten,
  zahl,
  zelle,
  link,
  schutzeintrag,
  hatTokS,
} from './lib.mjs'

const FAHIGKEITS_LABEL = {
  coding: 'Coding',
  reasoning: 'Reasoning',
  tools: 'Tools',
  vision: 'Bildverstehen',
  bildgenerierung: 'Bildgenerierung',
  video: 'Video',
  audio: 'Audio',
  stt: 'Spracherkennung',
  tts: 'Sprachausgabe',
  embeddings: 'Embeddings',
}
const FAEHIGKEITS_ORDER = Object.keys(FAHIGKEITS_LABEL)
const MAX_STECKBRIEFE = 40
const VERALTET_NACH_TAGEN = 180

const FIXED_LEAD = `Diese Seite listet, wo du **kostenlose KI-Modelle über eine gehostete API** nutzen
kannst — Gratis-Modelle mit Preis 0 und Gratis-Kontingente (Free Tiers) bezahlter
Anbieter. Alles hier läuft ohne Kreditkarte und ohne eigene GPU. Lokal betriebene
Modelle (eigene Hardware, llama.cpp, Ollama und Ähnliches) sind bewusst **nicht**
Teil der Seite.

Wie du einen Anbieter konkret anbindest, steht in der
[Anleitung Open WebUI](anleitung/openwebui.md) (Chat im Browser) und in der
[Anleitung Tokens](anleitung/tokens.md) (Chat und Coding über die Schul-API).`

const FIXED_KOSTET = `Gratis heißt fast immer: du zahlst nicht mit Geld, sondern mit Grenzen.

- **Rate-Limits.** OpenRouter erlaubt 20 Anfragen pro Minute und 50 pro Tag, wenn du
  unter 10 Credits gekauft hast — mehr gibt es erst mit Guthaben. Groq begrenzt den
  Free Plan je Modell (etwa 30 Anfragen/Minute und 1.000/Tag für \`gpt-oss-120b\`).
  Die Spalte „Limits“ in der Anbietertabelle zeigt den aktuellen Stand mit Quelle.
- **Modelle verschwinden.** Stealth- und Preview-Modelle sind oft nach Wochen wieder
  weg. Auf der Seite steht bei jedem Eintrag, wie lange er schon gelistet ist; ein
  verschwundenes Modell bleibt nicht stehen, nur weil es einmal gut war.
- **Kein SLA.** Gratis-Endpunkte sind bei hoher Last eher überlastet oder langsamer.
  Diktate und Abgaben gehören nicht darauf.
- **Datenschutz.** Bei mehreren Gratis-Modellen ist dokumentiert, dass Prompts zum
  Modelltraining genutzt oder gespeichert werden — diese Modelle tragen das Zeichen
  ⚠ mit Quellenangabe am Seitenende. Ein Modell **ohne** Zeichen ist damit nicht
  automatisch unbedenklich; es heißt nur, dass wir keinen Beleg gefunden haben.
  Grundsätzlich gehören personenbezogene Daten (Namen, Noten, Kontakte) in **keinen**
  Gratis-Endpunkt — dafür gibt es die Schul-API mit europäischem Vertrag.
- **Nicht von hier.** Lokal betriebene Modelle auf eigener Hardware sind bewusst nicht
  gelistet — dafür siehe [Angebote](angebote.md) (Hardware).`

function festerText() {
  return FIXED_KOSTET
}

/** Pure renderer: builds the whole page from parsed inputs. Exported for tests. */
export function renderSeite({ snapshot, anbieterDaten, katalog, fundstellen }) {
  const datum = String(snapshot?.erstellt ?? new Date().toISOString()).slice(0, 10)
  const provider = anbieterDaten?.anbieter ?? []
  const nachId = new Map(provider.map((a) => [a.id, a]))
  const katalogNachSchluessel = new Map((katalog?.modelle ?? []).map((m) => [m.schluessel, m]))
  const zeilen = []

  // ── intro ────────────────────────────────────────────────────────────────
  zeilen.push('# Gratis-Modelle', '', `_Aktualisiert: ${datum}._`, '', FIXED_LEAD, '')

  // ── womit anfangen ───────────────────────────────────────────────────────
  zeilen.push(`## ${ABSCHNITTE[0]}`, '')
  const leitung = katalog?.leitung?.womit_anfangen ?? []
  if (leitung.length > 0) for (const s of leitung) zeilen.push(`- ${s}`)
  else zeilen.push('_Noch keine Empfehlungen — die erste Ausfüllung läuft._')
  zeilen.push('')

  // ── Anbieter ─────────────────────────────────────────────────────────────
  zeilen.push(`## ${ABSCHNITTE[1]}`, '')
  const geprueft = provider.filter((a) => a.status === 'geprueft')
  const gelistet = provider.filter((a) => a.status === 'gelistet')
  const ausgeschlossen = provider.filter((a) => a.status === 'ausgeschlossen')

  if (geprueft.length > 0) {
    zeilen.push('### Geprüfte Anbieter', '')
    zeilen.push('Zugang ohne Bezahlschritt ist hier mit Quelle belegt.', '')
    zeilen.push('| Anbieter | Was gratis ist | Zugang | Limits | Datenschutz | Stand | Quelle |')
    zeilen.push('|---|---|---|---|---|---|---|')
    for (const a of geprueft) {
      const d = a.datenschutz ?? { nutzung: 'unbekannt' }
      const schutz =
        d.nutzung === 'training'
          ? '⚠ Trainingsnutzung belegt'
          : d.nutzung === 'protokollierung'
            ? '⚠ Speicherung belegt'
            : d.nutzung === 'keine'
              ? 'laut Anbieter keine'
              : 'k. A.'
      zeilen.push(
        `| ${zelle(a.name)} | ${zelle(a.was_gratis)} | ${zelle(a.zugang?.client)}${a.zugang?.anmerkung ? ` — ${zelle(a.zugang.anmerkung)}` : ''} | ${zelle(a.limits)} | ${schutzeintragZelle(schutz, d)} | ${zelle(a.stand)} | ${link('Quelle', a.quelle)} |`,
      )
    }
    zeilen.push('')
  }
  if (gelistet.length > 0) {
    zeilen.push('### Weitere Anbieter (noch ungeprüft)', '')
    zeilen.push('Diese Anbieter stehen auf der Kandidatenliste; der Zugang ohne Bezahlschritt ist hier noch nicht belegt.', '')
    zeilen.push('| Anbieter | Hinweis | Quelle |')
    zeilen.push('|---|---|---|')
    for (const a of gelistet) {
      zeilen.push(`| ${zelle(a.name)} | ${zelle(a.hinweis)} | ${link('Quelle', a.quelle)} |`)
    }
    zeilen.push('')
  }
  if (ausgeschlossen.length > 0) {
    zeilen.push('### Warum andere Anbieter fehlen', '')
    zeilen.push(
      ausgeschlossen.map((a) => `**${zelle(a.name)}** (${zelle(a.grund)})`).join(' · '),
      '',
    )
  }

  // ── Modelle nach Anbieter ────────────────────────────────────────────────
  zeilen.push(`## ${ABSCHNITTE[2]}`, '')
  const fussnoten = []
  const fussnotenIndex = new Map()
  const zuRenderndeModelle = sammleModelle({ snapshot, provider, katalogNachSchluessel })
  for (const a of geprueft) {
    const modelle = zuRenderndeModelle.filter((m) => m.anbieter === a.id)
    if (modelle.length === 0) continue
    const mitUptime = modelle.some((m) => typeof m.uptime_24h === 'number')
    zeilen.push(`### ${zelle(a.name)}`, '')
    zeilen.push(
      mitUptime
        ? '| Modell | Parameter | Kontext | Fähigkeiten | tok/s | Verfügbarkeit (24 h) | Stand | Quelle |'
        : '| Modell | Parameter | Kontext | Fähigkeiten | tok/s | Stand | Quelle |',
    )
    zeilen.push(mitUptime ? '|---|---|---|---|---|---|---|---|' : '|---|---|---|---|---|---|---|')
    for (const m of modelle) {
      const marker = schutzeintrag(m.katalog ?? {}, a)
      let fussnoteNr = null
      if (marker) {
        const id = `${m.anbieter}|${marker.nutzung}|${marker.quelle}`
        if (!fussnotenIndex.has(id)) {
          fussnotenIndex.set(id, fussnoten.length + 1)
          fussnoten.push({ nr: fussnoten.length + 1, nutzung: marker.nutzung, quelle: marker.quelle, anbieter: a.name })
        }
        fussnoteNr = fussnotenIndex.get(id)
      }
      const name = modellZelle(m, fussnoteNr)
      const parameter = parameterZelle(m)
      const kontext = m.kontext ? `${zahl(m.kontext)} Token` : 'k. A.'
      const faehigkeiten =
        (m.faehigkeiten ?? []).length > 0 ? (m.faehigkeiten ?? []).map((f) => FAHIGKEITS_LABEL[f] ?? f).join(', ') : 'k. A.'
      const toks = tokSZelle(m)
      const verfuegbarkeit = mitUptime ? `| ${typeof m.uptime_24h === 'number' ? `${m.uptime_24h} %` : 'k. A.'} ` : ''
      const stand = m.quelle_modelle === 'kuratiert' ? zelle(m.katalog?.last_seen ?? datum) : zelle(datum)
      const quelle = quelleZelle(m, a)
      zeilen.push(`| ${name} | ${parameter} | ${kontext} | ${faehigkeiten} | ${toks} ${verfuegbarkeit}| ${stand} | ${quelle} |`)
    }
    zeilen.push('')
  }
  if (zuRenderndeModelle.length === 0) zeilen.push('_Noch keine Modellliste — die erste Ernte läuft._', '')

  // ── Modelle nach Fähigkeit ───────────────────────────────────────────────
  zeilen.push(`## ${ABSCHNITTE[3]}`, '')
  let faehigGefunden = false
  for (const f of FAEHIGKEITS_ORDER) {
    const treffer = zuRenderndeModelle.filter((m) => (m.faehigkeiten ?? []).includes(f))
    if (treffer.length === 0) continue
    faehigGefunden = true
    zeilen.push(`### ${FAHIGKEITS_LABEL[f]}`, '')
    zeilen.push('| Modell | Anbieter | Parameter | tok/s |')
    zeilen.push('|---|---|---|---|')
    for (const m of treffer) {
      zeilen.push(
        `| ${modellZelle(m, null)} | ${zelle(nachId.get(m.anbieter)?.name ?? m.anbieter)} | ${parameterZelle(m)} | ${tokSZelle(m)} |`,
      )
    }
    zeilen.push('')
  }
  if (!faehigGefunden) zeilen.push('_Noch keine Einträge — die erste Ausfüllung läuft._', '')

  // ── Steckbriefe ──────────────────────────────────────────────────────────
  zeilen.push(`## ${ABSCHNITTE[4]}`, '')
  const steckbriefe = zuRenderndeModelle
    .filter((m) => String(m.katalog?.beschreibung ?? '').trim() !== '')
    .sort((x, y) => String(y.katalog?.last_seen ?? '').localeCompare(String(x.katalog?.last_seen ?? '')))
    .slice(0, MAX_STECKBRIEFE)
  if (steckbriefe.length === 0) {
    zeilen.push('_Noch keine Steckbriefe — die erste Ausfüllung läuft._', '')
  } else {
    for (const m of steckbriefe) {
      const k = m.katalog
      const anbieterName = nachId.get(m.anbieter)?.name ?? m.anbieter
      zeilen.push(`### ${zelle(m.name)} — ${zelle(anbieterName)}`, '')
      if (k.firma) zeilen.push(`- **Firma:** ${zelle(k.firma)}`)
      if (m.parameter) zeilen.push(`- **Parameter:** ${parameterZelle(m)}`)
      if ((m.faehigkeiten ?? []).length > 0)
        zeilen.push(`- **Fähigkeiten:** ${(m.faehigkeiten ?? []).map((f) => FAHIGKEITS_LABEL[f] ?? f).join(', ')}`)
      if (k.benchmark?.text)
        zeilen.push(`- **Benchmark:** ${zelle(k.benchmark.text)}${k.benchmark.quelle ? ` — ${link('Quelle', k.benchmark.quelle)}` : ''}`)
      if (k.besonderheit) zeilen.push(`- **Besonderheit:** ${zelle(k.besonderheit)}`)
      const a = nachId.get(m.anbieter)
      if (a) zeilen.push(`- **Zugang:** ${zelle(a.zugang?.client)} — ${zelle(a.limits)} (${link('Anbieter-Quelle', a.quelle)})`)
      zeilen.push('')
    }
  }

  // ── Was Nutzer berichten ─────────────────────────────────────────────────
  zeilen.push(`## ${ABSCHNITTE[5]}`, '')
  const jetzt = Date.now()
  const nutzbar = (fundstellen ?? []).filter((f) => f.umgebung === 'anbieter-gehostet')
  const gruppen = new Map()
  for (const f of nutzbar) {
    if (!gruppen.has(f.anbieter)) gruppen.set(f.anbieter, [])
    gruppen.get(f.anbieter).push(f)
  }
  if (gruppen.size === 0) {
    zeilen.push('_Noch keine Fundstellen — die erste Recherche läuft._', '')
  } else {
    zeilen.push('Kurzfassung aus Foren und Issue-Trackern, immer mit Link. „belegt“ heißt mit nachvollziehbarem Aufbau, „Bericht“ ist eine einzelne Erfahrung.', '')
    for (const [anbieterId, funde] of gruppen) {
      const a = nachId.get(anbieterId)
      zeilen.push(`### ${zelle(a?.name ?? anbieterId)}`, '')
      for (const f of funde.slice().sort((x, y) => String(y.datum).localeCompare(String(x.datum)))) {
        const tage = (jetzt - Date.parse(f.datum)) / 86_400_000
        const alt = tage > VERALTET_NACH_TAGEN ? ' *(älterer Bericht)*' : ''
        const art = f.art === 'problem' ? ' **Problem:**' : f.art === 'messung' ? ' **belegt:**' : ''
        zeilen.push(`- ${art} ${zelle(f.aussage)} — ${zelle(f.datum)}${alt}, ${link('Quelle', f.url)} (${f.konfidenz})`)
      }
      zeilen.push('')
    }
  }

  // ── fester Block ─────────────────────────────────────────────────────────
  zeilen.push(`## ${ABSCHNITTE[6]}`, '', festerText(), '')

  // ── Fußnoten (Datenschutz-Marker) ────────────────────────────────────────
  if (fussnoten.length > 0) {
    zeilen.push('---', '')
    for (const f of fussnoten) {
      const text =
        f.nutzung === 'training'
          ? 'laut Anbieter können Prompts zum Modelltraining verwendet werden'
          : 'laut Anbieter werden Anfragen gespeichert bzw. protokolliert'
      zeilen.push(`${f.nr}. ⚠ **${zelle(f.anbieter)}:** ${text} — ${link('Quelle', f.quelle)}`)
    }
    zeilen.push('')
  }

  zeilen.push('---', '')
  zeilen.push('Zurück zur [Startseite](#/) · [Angebote](angebote.md) · [Anleitung Tokens](anleitung/tokens.md) · [Status](status.md)')
  return zeilen.join('\n') + '\n'
}

/** Merges harvested models with curated-only models into one render list. */
function sammleModelle({ snapshot, provider, katalogNachSchluessel }) {
  const liste = []
  const kuratierteAnbieter = new Set(provider.filter((a) => a.quelle_modelle === 'kuratiert' && a.status === 'geprueft').map((a) => a.id))
  const gesehen = new Set()
  for (const m of snapshot?.modelle ?? []) {
    if (m.art === 'alias') continue
    const katalogEintrag = katalogNachSchluessel.get(m.schluessel)
    if (katalogEintrag?.status === 'weg') continue
    liste.push(vereine(m, katalogEintrag))
    gesehen.add(m.schluessel)
  }
  for (const k of katalogNachSchluessel.values()) {
    if (gesehen.has(k.schluessel)) continue
    if (k.status !== 'aktiv') continue
    if (!kuratierteAnbieter.has(k.anbieter)) continue
    const eintrag = vereine(null, k)
    eintrag.quelle_modelle = 'kuratiert'
    liste.push(eintrag)
  }
  return liste.sort((x, y) => String(x.name).localeCompare(String(y.name), 'de'))
}

/** Merges a harvest entry with its curated entry into one render record. */
function vereine(chnipsel, katalog) {
  const e = chnipsel ?? {}
  const k = katalog ?? {}
  return {
    schluessel: k.schluessel ?? e.schluessel,
    anbieter: k.anbieter ?? e.anbieter,
    modell_id: k.modell_id ?? e.modell_id,
    name: k.name ?? e.name,
    art: k.art ?? e.art ?? 'sku',
    expiration: e.expiration ?? k.expiration ?? null,
    kontext: e.kontext ?? k.kontext ?? null,
    uptime_24h: e.uptime_24h ?? null,
    parameter: k.parameter ?? e.parameter_vorschlag ?? null,
    parameter_art: k.parameter_quelle ?? (e.parameter_art === 'name' ? 'Modellname' : e.parameter_art === 'hf' ? null : null),
    faehigkeiten: k.faehigkeiten ?? [],
    tok_s: k.tok_s ?? null,
    katalog: k,
    quelle_modelle: k.quelle_modelle ?? null,
  }
}

function modellZelle(m, fussnoteNr) {
  const zusaetze = []
  if (m.art === 'vorschau') zusaetze.push(m.expiration ? `Vorschau, bis ${m.expiration}` : 'Vorschau')
  if (m.art === 'alias') zusaetze.push('rollierender Alias')
  const name = `**${zelle(m.name)}**${zusaetze.length > 0 ? ` (${zusaetze.join(', ')})` : ''}${fussnoteNr ? ` ⚠${fussnoteNr}` : ''}`
  return name
}

function parameterZelle(m) {
  if (!m.parameter) return 'k. A.'
  const art = m.parameter_art
  if (art === 'Modellname') return `${zelle(m.parameter)} (laut Modellname)`
  if (art && /^https:\/\//.test(art)) return `${zelle(m.parameter)} — ${link('Quelle', art)}`
  return zelle(m.parameter)
}

function tokSZelle(m) {
  if (hatTokS(m.katalog ?? {})) {
    const q = m.katalog.tok_s.quelle
    return `${zelle(m.katalog.tok_s.text)}${q ? ` — ${link('Quelle', q)}` : ''}`
  }
  return 'k. A.'
}

function quelleZelle(m, a) {
  if (m.anbieter === 'openrouter') {
    const ohneSuffix = m.modell_id.split(':')[0]
    return link('Modellseite', `https://openrouter.ai/${ohneSuffix}`)
  }
  return link('Katalog', a.quelle)
}

function schutzeintragZelle(text, d) {
  if (text.startsWith('⚠')) return d.quelle ? `${text} — ${link('Quelle', d.quelle)}` : text
  return text
}

// ── CLI ──────────────────────────────────────────────────────────────────────
function argumente() {
  const args = process.argv.slice(2)
  const wert = (name) => {
    const i = args.indexOf(name)
    return i >= 0 ? args[i + 1] : undefined
  }
  return {
    snapshotDir: wert('--snapshot') ?? DEFAULT_WORKDIR,
    daten: wert('--daten') ?? DATEN_DIR,
    out: wert('--out') ?? ZIEL_DATEI,
  }
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const { snapshotDir, daten, out } = argumente()
  let snapshot
  try {
    snapshot = JSON.parse(readFileSync(path.join(snapshotDir, 'snapshot.json'), 'utf8'))
  } catch (fehler) {
    console.error(`render: snapshot fehlt unter ${snapshotDir} — zuerst harvest.mjs laufen lassen (${fehler.message})`)
    process.exit(2)
  }
  const anbieterDaten = liesDaten('anbieter.json', daten)
  const katalog = liesDaten('katalog.json', daten)
  const fundstellen = liesFundstellen(path.join(daten, 'fundstellen.jsonl'))
  const markdown = renderSeite({ snapshot, anbieterDaten, katalog, fundstellen })
  writeFileSync(out, markdown)
  console.log(`render: ${out} (${markdown.length} Zeichen)`)
}

function liesFundstellen(p) {
  try {
    return readFileSync(p, 'utf8')
      .split('\n')
      .filter((z) => z.trim() !== '')
      .map((z) => JSON.parse(z))
  } catch {
    return []
  }
}

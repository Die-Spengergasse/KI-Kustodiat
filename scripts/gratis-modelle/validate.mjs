// Validates the curated data files (anbieter.json, katalog.json,
// fundstellen.jsonl). Run by the weekly runner *before* render.mjs — a
// validation failure must abort the run, never ship a broken page.
//
//   node validate.mjs [--daten <dir>]
//
// Exit 0 clean, 1 with a list of findings.

import { readFileSync, existsSync } from 'node:fs'
import path from 'node:path'
import { DATEN_DIR, FAEHIGKEITEN } from './lib.mjs'

const datenDir = process.argv.includes('--daten') ? process.argv[process.argv.indexOf('--daten') + 1] : DATEN_DIR
const fehler = []
const iss = (pfad, bedingung, meldung) => {
  if (!bedingung) fehler.push(`${pfad}: ${meldung}`)
}
const isDatum = (s) => /^\d{4}-\d{2}-\d{2}$/.test(String(s ?? ''))
const isUrl = (s) => /^https:\/\//.test(String(s ?? ''))

// ── anbieter.json ────────────────────────────────────────────────────────────
const statusWerte = ['geprueft', 'gelistet', 'ausgeschlossen']
const nutzungsWerte = ['training', 'protokollierung', 'keine', 'unbekannt']
const artenWerte = ['sku', 'kontingent']
const modellQuellen = ['openrouter', 'opencode', 'nvidia', 'kuratiert', 'keine']

let anbieter = null
try {
  anbieter = JSON.parse(readFileSync(path.join(datenDir, 'anbieter.json'), 'utf8'))
} catch (fehler) {
  iss('anbieter.json', false, `nicht lesbar: ${fehler.message}`)
}
const ids = new Set()
for (const a of anbieter?.anbieter ?? []) {
  const p = `anbieter.json#${a.id}`
  iss(p, typeof a.id === 'string' && a.id !== '', 'id fehlt')
  iss(p, !ids.has(a.id), 'id doppelt')
  ids.add(a.id)
  iss(p, statusWerte.includes(a.status), `status '${a.status}' unbekannt`)
  iss(p, Array.isArray(a.art) && a.art.every((x) => artenWerte.includes(x)), `art '${a.art}' unbekannt`)
  iss(p, modellQuellen.includes(a.quelle_modelle), `quelle_modelle '${a.quelle_modelle}' unbekannt`)
  if (a.status === 'ausgeschlossen') iss(p, String(a.grund ?? '').trim() !== '', 'ausgeschlossen ohne grund')
  if (a.status === 'geprueft') {
    iss(p, isUrl(a.quelle), 'geprueft ohne https-Quelle')
    iss(p, isDatum(a.stand), 'geprueft ohne stand-Datum')
  }
  const d = a.datenschutz
  if (d) {
    iss(p, nutzungsWerte.includes(d.nutzung), `datenschutz.nutzung '${d.nutzung}' unbekannt`)
    if (d.nutzung !== 'unbekannt') {
      iss(p, isUrl(d.quelle), `datenschutz.nutzung '${d.nutzung}' ohne Quelle`)
      iss(p, isDatum(d.stand), `datenschutz.nutzung '${d.nutzung}' ohne stand-Datum`)
    }
  }
  iss(p, a.zugang && typeof a.zugang.client === 'string', 'zugang.client fehlt')
}

// ── katalog.json ─────────────────────────────────────────────────────────────
let katalog = null
try {
  katalog = JSON.parse(readFileSync(path.join(datenDir, 'katalog.json'), 'utf8'))
} catch (fehler) {
  iss('katalog.json', false, `nicht lesbar: ${fehler.message}`)
}
const schluessel = new Set()
for (const m of katalog?.modelle ?? []) {
  const p = `katalog.json#${m.schluessel}`
  iss(p, typeof m.schluessel === 'string' && m.schluessel.includes('::'), 'schluessel fehlt oder ohne Anbieter-Trenner')
  iss(p, !schluessel.has(m.schluessel), 'schluessel doppelt')
  schluessel.add(m.schluessel)
  iss(p, ids.has(m.anbieter), `anbieter '${m.anbieter}' fehlt in anbieter.json`)
  iss(p, ['aktiv', 'weg'].includes(m.status), `status '${m.status}' unbekannt`)
  iss(p, isDatum(m.first_seen), 'first_seen fehlt oder falsch')
  iss(p, isDatum(m.last_seen), 'last_seen fehlt oder falsch')
  iss(p, Array.isArray(m.faehigkeiten) && m.faehigkeiten.every((f) => FAEHIGKEITEN.includes(f)), `faehigkeiten '${m.faehigkeiten}' unbekannt`)
  if (m.faehigkeiten?.includes('coding')) {
    iss(p, isUrl(m.coding_quelle), "'coding' ohne coding_quelle")
  }
  if (m.benchmark?.text) iss(p, isUrl(m.benchmark.quelle), 'benchmark.text ohne benchmark.quelle')
  if (m.tok_s?.text && m.tok_s.text.toLowerCase() !== 'k. a.') {
    iss(p, isUrl(m.tok_s.quelle), `tok_s '${m.tok_s.text}' ohne Quelle`)
  }
  const d = m.datenschutz
  if (d) {
    iss(p, ['training', 'protokollierung'].includes(d.nutzung), `datenschutz.nutzung '${d.nutzung}' ungueltig`)
    iss(p, isUrl(d.quelle), 'datenschutz ohne Quelle')
  }
}
const leitung = katalog?.leitung?.womit_anfangen
iss(
  'katalog.json#leitung',
  Array.isArray(leitung) && leitung.length >= 3 && leitung.length <= 6 && leitung.every((s) => typeof s === 'string' && s.length > 10),
  'womit_anfangen braucht 3–6 nichtleere Eintraege',
)

// ── fundstellen.jsonl ────────────────────────────────────────────────────────
const fundDatei = path.join(datenDir, 'fundstellen.jsonl')
if (existsSync(fundDatei)) {
  const zeilen = readFileSync(fundDatei, 'utf8').split('\n').filter((z) => z.trim() !== '')
  zeilen.forEach((zeile, i) => {
    const p = `fundstellen.jsonl#Zeile ${i + 1}`
    let f
    try {
      f = JSON.parse(zeile)
    } catch (e) {
      iss(p, false, `kein gueltiges JSON: ${e.message}`)
      return
    }
    iss(p, ['hn', 'github', 'huggingface', 'web', 'anbieter'].includes(f.quelle), `quelle '${f.quelle}' unbekannt`)
    iss(p, isUrl(f.url), 'url fehlt oder kein https')
    iss(p, isDatum(f.datum) && isDatum(f.erfasst), 'datum/erfasst fehlt oder falsch')
    iss(p, ids.has(f.anbieter), `anbieter '${f.anbieter}' fehlt in anbieter.json`)
    iss(p, ['messung', 'problem', 'erfahrung', 'limit'].includes(f.art), `art '${f.art}' unbekannt`)
    iss(p, ['anbieter-gehostet', 'lokal', 'unklar'].includes(f.umgebung), `umgebung '${f.umgebung}' unbekannt`)
    iss(p, ['hoch', 'mittel', 'niedrig'].includes(f.konfidenz), `konfidenz '${f.konfidenz}' unbekannt`)
    iss(p, typeof f.aussage === 'string' && f.aussage.length > 0 && f.aussage.length <= 300, 'aussage fehlt oder laenger als 300 Zeichen')
    if (f.zitat !== undefined) iss(p, typeof f.zitat === 'string' && f.zitat.length <= 200, 'zitat laenger als 200 Zeichen')
  })
}

if (fehler.length > 0) {
  console.error(`validate: ${fehler.length} Befund(e):`)
  for (const f of fehler) console.error(`  - ${f}`)
  process.exit(1)
}
console.log('validate: sauber')

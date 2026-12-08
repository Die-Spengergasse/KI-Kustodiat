// Validator tests (node:test): bad data must exit 1 with a finding, clean
// fixtures must exit 0. Run: node --test scripts/gratis-modelle/

import test from 'node:test'
import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { mkdtempSync, writeFileSync, mkdirSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import path from 'node:path'

const VALIDATOR = new URL('./validate.mjs', import.meta.url).pathname

function schreibe(dir, dateien) {
  mkdirSync(dir, { recursive: true })
  for (const [name, inhalt] of Object.entries(dateien)) {
    writeFileSync(path.join(dir, name), typeof inhalt === 'string' ? inhalt : JSON.stringify(inhalt, null, 2))
  }
}

const okAnbieter = {
  version: 1,
  anbieter: [
    {
      id: 'openrouter',
      name: 'OpenRouter',
      status: 'geprueft',
      art: ['sku'],
      grund: '',
      quelle_modelle: 'openrouter',
      was_gratis: 'Gratis-Varianten',
      zugang: { konto: 'ja', karte: 'nein', client: 'OpenAI-kompatible API', anmerkung: '' },
      limits: '20 RPM; 50/Tag',
      datenschutz: { nutzung: 'unbekannt', quelle: '', stand: '' },
      quelle: 'https://openrouter.ai/docs/api-reference/limits',
      stand: '2026-12-08',
    },
  ],
}

const okKatalog = {
  version: 1,
  leitung: { womit_anfangen: ['Erster Eintrag mit ausreichend Text.', 'Zweiter Eintrag mit ausreichend Text.', 'Dritter Eintrag mit ausreichend Text.'] },
  modelle: [],
}

function lauf(dir) {
  return spawnSync(process.execPath, [VALIDATOR, '--daten', dir], { encoding: 'utf8' })
}

test('saubere Minimaldaten gelten', () => {
  const dir = mkdtempSync(path.join(tmpdir(), 'gratis-validate-ok-'))
  schreibe(dir, { 'anbieter.json': okAnbieter, 'katalog.json': okKatalog })
  const ergebnis = lauf(dir)
  assert.equal(ergebnis.status, 0, ergebnis.stderr)
  assert.ok(ergebnis.stdout.includes('sauber'))
  rmSync(dir, { recursive: true, force: true })
})

test('ausgeschlossen ohne Grund wird abgelehnt', () => {
  const dir = mkdtempSync(path.join(tmpdir(), 'gratis-validate-grund-'))
  const daten = JSON.parse(JSON.stringify(okAnbieter))
  daten.anbieter.push({ ...daten.anbieter[0], id: 'gitlab', status: 'ausgeschlossen', grund: '' })
  schreibe(dir, { 'anbieter.json': daten, 'katalog.json': okKatalog })
  const ergebnis = lauf(dir)
  assert.equal(ergebnis.status, 1)
  assert.ok(ergebnis.stderr.includes('grund'))
  rmSync(dir, { recursive: true, force: true })
})

test('coding ohne Quelle wird abgelehnt', () => {
  const dir = mkdtempSync(path.join(tmpdir(), 'gratis-validate-coding-'))
  const katalog = JSON.parse(JSON.stringify(okKatalog))
  katalog.modelle.push({
    schluessel: 'openrouter::a/b:free',
    anbieter: 'openrouter',
    modell_id: 'a/b:free',
    name: 'A B',
    firma: '',
    art: 'sku',
    kontext: null,
    parameter: null,
    parameter_quelle: null,
    faehigkeiten: ['coding'],
    coding_quelle: '',
    beschreibung: '',
    benchmark: { text: '', quelle: '' },
    besonderheit: '',
    tok_s: { text: '', quelle: '' },
    datenschutz: null,
    first_seen: '2026-12-08',
    last_seen: '2026-12-08',
    status: 'aktiv',
  })
  schreibe(dir, { 'anbieter.json': okAnbieter, 'katalog.json': katalog })
  const ergebnis = lauf(dir)
  assert.equal(ergebnis.status, 1)
  assert.ok(ergebnis.stderr.includes('coding_quelle'))
  rmSync(dir, { recursive: true, force: true })
})

test('Datenschutz-Marker ohne Quelle wird abgelehnt', () => {
  const dir = mkdtempSync(path.join(tmpdir(), 'gratis-validate-privacy-'))
  const daten = JSON.parse(JSON.stringify(okAnbieter))
  daten.anbieter[0].datenschutz = { nutzung: 'training', quelle: '', stand: '' }
  schreibe(dir, { 'anbieter.json': daten, 'katalog.json': okKatalog })
  const ergebnis = lauf(dir)
  assert.equal(ergebnis.status, 1)
  assert.ok(ergebnis.stderr.includes('ohne Quelle'))
  rmSync(dir, { recursive: true, force: true })
})

test('Fundstelle ohne Umgebung wird abgelehnt', () => {
  const dir = mkdtempSync(path.join(tmpdir(), 'gratis-validate-fund-'))
  schreibe(dir, { 'anbieter.json': okAnbieter, 'katalog.json': okKatalog })
  writeFileSync(
    path.join(dir, 'fundstellen.jsonl'),
    JSON.stringify({ quelle: 'hn', url: 'https://x.example/1', datum: '2026-12-01', erfasst: '2026-12-08', anbieter: 'openrouter', art: 'erfahrung', umgebung: 'im-Flugzeug', konfidenz: 'mittel', aussage: 'kurz' }) + '\n',
  )
  const ergebnis = lauf(dir)
  assert.equal(ergebnis.status, 1)
  assert.ok(ergebnis.stderr.includes('umgebung'))
  rmSync(dir, { recursive: true, force: true })
})

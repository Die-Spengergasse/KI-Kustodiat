// Renderer tests (node:test, no dependencies): fixtures inline, pure renderer,
// no network. Run: node --test scripts/gratis-modelle/

import test from 'node:test'
import assert from 'node:assert/strict'
import { renderSeite } from './render.mjs'
import { ABSCHNITTE } from './lib.mjs'

const snapshot = {
  erstellt: '2026-12-08T06:00:00.000Z',
  modelle: [
    {
      schluessel: 'openrouter::nvidia/nemotron-3.5-lightning:free',
      anbieter: 'openrouter',
      modell_id: 'nvidia/nemotron-3.5-lightning:free',
      name: 'NVIDIA: Nemotron 3.5 Lightning (free)',
      art: 'sku',
      kontext: 1_000_000,
      modalitaeten: { eingabe: ['text'], ausgabe: ['text'] },
      reasoning: true,
      tools: true,
      open_weights: true,
      hf_id: null,
      expiration: null,
      uptime_24h: 100,
      beschreibung_offiziell: '',
    },
    {
      schluessel: 'openrouter::google/lyria-3-pro-preview',
      anbieter: 'openrouter',
      modell_id: 'google/lyria-3-pro-preview',
      name: 'Google: Lyria 3 Pro (Preview)',
      art: 'vorschau',
      kontext: null,
      modalitaeten: { eingabe: ['text'], ausgabe: ['audio'] },
      reasoning: false,
      tools: false,
      open_weights: false,
      hf_id: null,
      expiration: '2026-12-31',
      uptime_24h: null,
      beschreibung_offiziell: '',
    },
    {
      schluessel: 'openrouter::openrouter/free',
      anbieter: 'openrouter',
      modell_id: 'openrouter/free',
      name: 'OpenRouter Free Router',
      art: 'alias',
      kontext: 200_000,
      modalitaeten: { eingabe: ['text'], ausgabe: ['text'] },
      reasoning: false,
      tools: false,
      open_weights: false,
      hf_id: null,
      expiration: null,
      uptime_24h: null,
      beschreibung_offiziell: '',
    },
    {
      schluessel: 'opencode::big-pickle',
      anbieter: 'opencode',
      modell_id: 'big-pickle',
      name: 'Big Pickle',
      art: 'sku',
      kontext: 200_000,
      modalitaeten: { eingabe: ['text'], ausgabe: ['text'] },
      reasoning: true,
      tools: true,
      open_weights: false,
      hf_id: null,
      expiration: null,
      uptime_24h: null,
      beschreibung_offiziell: 'Reasoning model for deliberate analysis',
    },
    {
      schluessel: 'nvidia::nvidia/nemotron-3-nano-omni-30b-a3b-reasoning',
      anbieter: 'nvidia',
      modell_id: 'nvidia/nemotron-3-nano-omni-30b-a3b-reasoning',
      name: 'Nemotron 3 Nano Omni 30B A3B Reasoning',
      art: 'kontingent',
      kontext: null,
      modalitaeten: { eingabe: [], ausgabe: [] },
      reasoning: false,
      tools: false,
      open_weights: null,
      hf_id: null,
      expiration: null,
      uptime_24h: null,
      beschreibung_offiziell: '',
    },
  ],
}

const anbieterDaten = {
  version: 1,
  anbieter: [
    {
      id: 'openrouter',
      name: 'OpenRouter',
      status: 'geprueft',
      art: ['sku'],
      grund: '',
      quelle_modelle: 'openrouter',
      was_gratis: 'Gratis-Varianten bekannter Modelle',
      zugang: { konto: 'ja', karte: 'nein', client: 'OpenAI-kompatible API', anmerkung: '' },
      limits: '20 Anfragen/Minute; 50/Tag unter 10 Credits, sonst 1000/Tag',
      datenschutz: { nutzung: 'unbekannt', quelle: '', stand: '' },
      quelle: 'https://openrouter.ai/docs/api-reference/limits',
      stand: '2026-12-08',
    },
    {
      id: 'opencode',
      name: 'OpenCode Console',
      status: 'geprueft',
      art: ['sku'],
      grund: '',
      quelle_modelle: 'opencode',
      was_gratis: 'Free-Modelle, teils Stealth-Previews',
      zugang: { konto: 'ja', karte: 'nein', client: 'nur im OpenCode-Client', anmerkung: '' },
      limits: 'je Modell unterschiedlich',
      datenschutz: { nutzung: 'training', quelle: 'https://opencode.ai/docs/zen/', stand: '2026-12-08' },
      quelle: 'https://opencode.ai/docs/zen/',
      stand: '2026-12-08',
    },
    {
      id: 'nvidia',
      name: 'NVIDIA NIM',
      status: 'geprueft',
      art: ['kontingent'],
      grund: '',
      quelle_modelle: 'nvidia',
      was_gratis: 'Trial-Katalog mit Credits',
      zugang: { konto: 'ja', karte: 'unbekannt', client: 'OpenAI-kompatible API', anmerkung: '' },
      limits: 'Trial, Credits-Höhe ungeklärt',
      datenschutz: { nutzung: 'protokollierung', quelle: 'https://opencode.ai/docs/zen/', stand: '2026-12-08' },
      quelle: 'https://docs.api.nvidia.com/nim/',
      stand: '2026-12-08',
    },
    {
      id: 'groq',
      name: 'Groq',
      status: 'geprueft',
      art: ['kontingent'],
      grund: '',
      quelle_modelle: 'kuratiert',
      was_gratis: 'Free Plan mit harten Kontingenten',
      zugang: { konto: 'ja', karte: 'nein', client: 'OpenAI-kompatible API', anmerkung: '' },
      limits: 'gpt-oss-120b: 30 RPM, 1000/Tag',
      datenschutz: { nutzung: 'unbekannt', quelle: '', stand: '' },
      quelle: 'https://console.groq.com/docs/rate-limits',
      stand: '2026-12-08',
    },
    {
      id: 'gitlab',
      name: 'GitLab Duo',
      status: 'ausgeschlossen',
      art: [],
      grund: 'nur im GitLab-Abo enthalten',
      quelle_modelle: 'keine',
      zugang: { konto: 'ja', karte: 'ja', client: 'GitLab', anmerkung: '' },
      limits: '',
      datenschutz: { nutzung: 'unbekannt', quelle: '', stand: '' },
      quelle: 'https://about.gitlab.com',
      stand: '2026-12-08',
    },
  ],
}

const katalog = {
  version: 1,
  leitung: {
    womit_anfangen: [
      'Zum Ausprobieren im Browser: OpenCode Console im OpenCode-Client — Anmeldung genügt, keine Karte.',
      'Für eigene Skripte: OpenRouter mit einem `:free`-Modell — OpenAI-kompatibel, 50 Anfragen pro Tag.',
      'Für besonders großen Kontext: Nemotron 3.5 Lightning mit einer Million Token Kontext.',
    ],
  },
  modelle: [
    {
      schluessel: 'opencode::big-pickle',
      anbieter: 'opencode',
      modell_id: 'big-pickle',
      name: 'Big Pickle',
      firma: 'Stealth-Lab',
      art: 'sku',
      kontext: 200_000,
      parameter: 'unbekannt (Stealth)',
      parameter_quelle: null,
      faehigkeiten: ['reasoning', 'tools'],
      coding_quelle: '',
      beschreibung: 'Reasoning-Stealthmodell; läuft nur im OpenCode-Client.',
      benchmark: { text: 'keine unabhängige Benchmark-Quelle gefunden', quelle: '' },
      besonderheit: 'Während der Gratis-Phase dürfen die Prompts zum Training genutzt werden.',
      tok_s: { text: 'k. A.', quelle: '' },
      datenschutz: { nutzung: 'training', quelle: 'https://opencode.ai/docs/zen/' },
      first_seen: '2026-12-08',
      last_seen: '2026-12-08',
      status: 'aktiv',
    },
    {
      schluessel: 'groq::openai/gpt-oss-120b',
      anbieter: 'groq',
      modell_id: 'openai/gpt-oss-120b',
      name: 'GPT-OSS 120B',
      firma: 'OpenAI',
      art: 'kontingent',
      kontext: 131_072,
      parameter: '120B (5B aktiv)',
      parameter_quelle: 'https://huggingface.co/openai/gpt-oss-120b',
      faehigkeiten: ['coding', 'tools'],
      coding_quelle: 'https://console.groq.com/docs/coding-with-groq',
      beschreibung: '',
      benchmark: { text: '', quelle: '' },
      besonderheit: '',
      tok_s: { text: '~200 tok/s', quelle: 'https://example.com/messung' },
      datenschutz: null,
      first_seen: '2026-12-08',
      last_seen: '2026-12-08',
      status: 'aktiv',
    },
    {
      schluessel: 'openrouter::alt/verschollen:free',
      anbieter: 'openrouter',
      modell_id: 'alt/verschollen:free',
      name: 'Alt: Verschollen',
      firma: 'Alt',
      art: 'sku',
      kontext: null,
      parameter: null,
      parameter_quelle: null,
      faehigkeiten: [],
      coding_quelle: '',
      beschreibung: '',
      benchmark: { text: '', quelle: '' },
      besonderheit: '',
      tok_s: { text: '', quelle: '' },
      datenschutz: null,
      first_seen: '2026-11-01',
      last_seen: '2026-11-20',
      status: 'weg',
    },
  ],
}

const fundstellen = [
  {
    quelle: 'hn',
    url: 'https://news.ycombinator.com/item?id=1',
    datum: '2026-11-05',
    erfasst: '2026-12-08',
    anbieter: 'opencode',
    modell: 'big-pickle',
    art: 'erfahrung',
    umgebung: 'anbieter-gehostet',
    konfidenz: 'mittel',
    aussage: 'Nutzer kombiniert nvidia nim, opencode zen und google free models im Alltag.',
  },
  {
    quelle: 'hn',
    url: 'https://news.ycombinator.com/item?id=2',
    datum: '2026-10-01',
    erfasst: '2026-12-08',
    anbieter: 'opencode',
    modell: 'big-pickle',
    art: 'messung',
    umgebung: 'lokal',
    konfidenz: 'niedrig',
    aussage: 'Lokal auf einer 4090 gemessen — gehört nicht auf die Anbieter-Spalte.',
  },
]

function fixtures() {
  return { snapshot, anbieterDaten, katalog, fundstellen }
}

test('rendert alle Abschnitte in fester Reihenfolge', () => {
  const seite = renderSeite(fixtures())
  let pos = 0
  for (const abschnitt of ABSCHNITTE) {
    const gefunden = seite.indexOf(`## ${abschnitt}`)
    assert.ok(gefunden > pos, `Abschnitt '${abschnitt}' fehlt oder ist außerhalb der Reihenfolge`)
    pos = gefunden
  }
})

test('ist deterministisch', () => {
  assert.equal(renderSeite(fixtures()), renderSeite(fixtures()))
})

test('Startseite-Muster: H1, Aktualisiert-Zeile, kein alter Hash-Link', () => {
  const seite = renderSeite(fixtures())
  assert.ok(seite.startsWith('# Gratis-Modelle\n'))
  assert.ok(seite.includes('_Aktualisiert: 2026-12-08._'))
  assert.ok(!seite.includes('](#/status'))
})

test('Alias wird nicht gerendert, aktive Modelle schon', () => {
  const seite = renderSeite(fixtures())
  assert.ok(!seite.includes('OpenRouter Free Router'))
  assert.ok(seite.includes('Nemotron 3.5 Lightning'))
  assert.ok(!seite.includes('Alt: Verschollen'))
})

test('Vorschau zeigt das Ablaufdatum', () => {
  const seite = renderSeite(fixtures())
  assert.ok(seite.includes('Vorschau, bis 2026-12-31'))
})

test('tok/s ohne Beleg bleibt k. A., mit Beleg wird die Quelle verlinkt', () => {
  const seite = renderSeite(fixtures())
  assert.ok(seite.includes('| k. A. |'))
  assert.ok(seite.includes('~200 tok/s — [Quelle](https://example.com/messung)'))
})

test('Datenschutz-Marker mit Fußnote und Quelle', () => {
  const seite = renderSeite(fixtures())
  assert.ok(seite.includes('⚠1'))
  assert.ok(seite.includes('Big Pickle'))
  assert.ok(seite.includes('https://opencode.ai/docs/zen/'))
  assert.ok(seite.includes('zum Modelltraining'))
})

test('Kontext wird deutsch formatiert', () => {
  const seite = renderSeite(fixtures())
  assert.ok(seite.includes('1.000.000 Token'))
})

test('Kuratierte Modelle erscheinen ohne Snapshot', () => {
  const seite = renderSeite(fixtures())
  assert.ok(seite.includes('GPT-OSS 120B'))
  assert.ok(seite.includes('120B (5B aktiv) — [Quelle](https://huggingface.co/openai/gpt-oss-120b)'))
})

test('Lokale Fundstellen erscheinen nicht unter "Was Nutzer berichten"', () => {
  const seite = renderSeite(fixtures())
  assert.ok(seite.includes('opencode zen und google free models'))
  assert.ok(!seite.includes('4090 gemessen'))
})

test('Ausgeschlossene Anbieter erscheinen nur mit Grund', () => {
  const seite = renderSeite(fixtures())
  assert.ok(seite.includes('nur im GitLab-Abo enthalten'))
})

test('Coding in der Fähigkeitsliste ist mit Quelle belegt (Voraussetzung aus validate)', () => {
  assert.equal(katalog.modelle.find((m) => m.faehigkeiten.includes('coding')).coding_quelle, 'https://console.groq.com/docs/coding-with-groq')
})

// Shared logic for the free-model pipeline (#67): schema constants, pure
// classification helpers used by harvest.mjs, and formatting helpers used by
// render.mjs. Everything here is pure and unit-tested (render.test.mjs).

import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import path from 'node:path'

export const REPO_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..')
export const DATEN_DIR = path.join(REPO_ROOT, 'docs', 'Recherche', 'gratis-modelle')
export const DEFAULT_WORKDIR = '/tmp/kik-gratis-modelle'
export const ZIEL_DATEI = path.join(REPO_ROOT, 'website', 'content', 'gratis-modelle.md')

/** Capability vocabulary of `katalog.json` `faehigkeiten`. */
export const FAEHIGKEITEN = [
  'coding',
  'reasoning',
  'tools',
  'vision',
  'bildgenerierung',
  'video',
  'audio',
  'stt',
  'tts',
  'embeddings',
]

/** Fixed section order of the generated page — the page always shows all of them. */
export const ABSCHNITTE = [
  'Womit anfangen',
  'Anbieter',
  'Modelle nach Anbieter',
  'Modelle nach Fähigkeit',
  'Steckbriefe',
  'Was Nutzer berichten',
  'Was Gratis wirklich kostet',
]

/** Harvest sources, in the order the runner reports them. */
export const QUELLEN = {
  openrouter: 'https://openrouter.ai/api/v1/models',
  opencode: 'https://opencode.ai/inference/v1/models',
  nvidia: 'https://integrate.api.nvidia.com/v1/models',
}

const USER_AGENT = 'kik-kustodiat-gratis-modelle/1.0 (https://kik.spengergasse.at)'

/** JSON fetch with a timeout and one retry; throws with the status on failure. */
export async function holeJson(url, versuche = 2) {
  let letzterFehler
  for (let i = 0; i < versuche; i++) {
    try {
      const antwort = await fetch(url, {
        headers: { 'user-agent': USER_AGENT, accept: 'application/json' },
        signal: AbortSignal.timeout(30_000),
      })
      if (!antwort.ok) throw new Error(`HTTP ${antwort.status}`)
      return await antwort.json()
    } catch (fehler) {
      letzterFehler = fehler
    }
  }
  throw letzterFehler
}

/** Reads JSON from the data directory; `null` when the file does not exist yet. */
export function liesDaten(datei, dir = DATEN_DIR) {
  try {
    return JSON.parse(readFileSync(path.join(dir, datei), 'utf8'))
  } catch (fehler) {
    if (fehler.code === 'ENOENT') return null
    throw fehler
  }
}

/**
 * Classifies one OpenRouter model. Returns `null` for models that must never
 * reach the page (paid models), and an entry for free ones. The free check is
 * exact price equality with 0 — anything else (negative, string junk) is not
 * free and must not be guessed into the list.
 */
export function openrouterEintrag(m) {
  const preis = m.pricing ?? {}
  const gratis =
    (preis.prompt === '0' || preis.prompt === 0) && (preis.completion === '0' || preis.completion === 0)
  if (!gratis) return null
  const id = String(m.id ?? '')
  const arch = m.architecture ?? {}
  let art = 'vorschau'
  if (id === 'openrouter/free' || id.endsWith('/free')) art = 'alias'
  else if (id.startsWith('~')) art = 'alias'
  else if (id.endsWith(':free')) art = 'sku'
  return {
    schluessel: `openrouter::${id}`,
    anbieter: 'openrouter',
    modell_id: id,
    name: String(m.name ?? id),
    art,
    kontext: typeof m.context_length === 'number' ? m.context_length : null,
    modalitaeten: {
      eingabe: arch.input_modalities ?? ['text'],
      ausgabe: arch.output_modalities ?? ['text'],
    },
    reasoning: (m.supported_parameters ?? []).includes('reasoning'),
    tools: (m.supported_parameters ?? []).includes('tools'),
    open_weights: m.is_open_weight === true,
    hf_id: m.hugging_face_id || null,
    expiration: m.expiration_date || null,
    uptime_24h: null,
    beschreibung_offiziell: String(m.description ?? '').slice(0, 600),
  }
}

/** Classifies one OpenCode Console model (official `/inference/v1/models`). */
export function opencodeEintrag(m) {
  const kosten = m.cost?.text ?? {}
  const gratis = kosten.input?.price === 0 && kosten.output?.price === 0
  if (!gratis) return null
  return {
    schluessel: `opencode::${m.id}`,
    anbieter: 'opencode',
    modell_id: m.id,
    name: String(m.name ?? m.id),
    art: 'sku',
    kontext: m.limit?.context ?? null,
    modalitaeten: {
      eingabe: m.modalities?.input ?? ['text'],
      ausgabe: m.modalities?.output ?? ['text'],
    },
    reasoning: m.capabilities?.reasoning?.supported === true,
    tools: m.capabilities?.tools?.supported === true,
    open_weights: m.open_weights === true,
    hf_id: null,
    expiration: null,
    uptime_24h: null,
    beschreibung_offiziell: String(m.description ?? '').slice(0, 600),
  }
}

/**
 * Classifies one NVIDIA catalog entry. The public `/v1/models` endpoint only
 * carries the id — context and modalities stay unknown until the curated
 * catalog fills them in.
 */
export function nvidiaEintrag(m) {
  const id = String(m.id ?? '')
  if (!id) return null
  return {
    schluessel: `nvidia::${id}`,
    anbieter: 'nvidia',
    modell_id: id,
    name: nvidiaName(id),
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
  }
}

/** `nvidia/nemotron-3.5-lightning-30b-a3b` → `Nemotron 3.5 Lightning 30B A3B`. */
export function nvidiaName(id) {
  return id
    .split('/')[1]
    .split('-')
    .map((teil) => (/^\d/.test(teil) || teil.length <= 4 ? teil.toUpperCase() : teil[0].toUpperCase() + teil.slice(1)))
    .join(' ')
    .replace(/\bA3B\b/i, 'A3B')
}

/**
 * Parameter hint from the model id/name, e.g. `…-30b-a3b` → `30B (3B aktiv)`.
 * Heuristic, always labelled `art: "name"` — never published without that label.
 */
export function parameterAusName(id) {
  const treffer = String(id).match(/(\d+(?:\.\d+)?)b(?:-a(\d+(?:\.\d+)?)b)?/i)
  if (!treffer) return null
  const gross = `${treffer[1]}B`
  return treffer[2] ? `${gross} (${treffer[2]}B aktiv)` : gross
}

/** German number formatting for token counts: `1000000` → `1.000.000`.
 *  Own grouping (not toLocaleString) so output never depends on ICU data. */
export function zahl(wert) {
  if (typeof wert !== 'number') return 'k. A.'
  return String(wert).replace(/\B(?=(\d{3})+(?!\d))/g, '.')
}

/** Escapes a string for use inside a Markdown table cell. */
export function zelle(text) {
  return String(text ?? 'k. A.').replace(/\|/g, '\\|').replace(/\r?\n/g, ' ')
}

/** `[label](url)` when the url is https, the bare label otherwise. */
export function link(label, url) {
  if (url && /^https:\/\//.test(url)) return `[${label}](${url})`
  return label
}

/** Resolves the privacy marker: model override wins over the provider default. */
export function schutzeintrag(modell, anbieter) {
  const eintrag = modell.datenschutz ?? anbieter?.datenschutz ?? null
  if (!eintrag || eintrag.nutzung === 'unbekannt' || eintrag.nutzung === 'keine') return null
  if (!eintrag.quelle) return null // no source, no marker — never warn on a guess
  return eintrag
}

/** True when the model entry carries a usable tok/s statement. */
export function hatTokS(modell) {
  const text = String(modell.tok_s?.text ?? '').trim()
  return text !== '' && text.toLowerCase() !== 'k. a.' && !!modell.tok_s?.quelle
}

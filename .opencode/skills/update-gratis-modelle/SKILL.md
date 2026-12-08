---
name: update-gratis-modelle
description: >-
  Aktualisiert die Gratis-Modell-Seite (Route /gratis-modelle) mit frischen
  API-Fakten, kuratierten Beschreibungen und Foren-Fundstellen. Nutze diesen
  Skill, wenn es heißt „Gratis-Modelle aktualisieren“, „gratis Modelle
  recherchieren“, „update free models“ oder „Gratis-Modell-Seite neu bauen“.
license: MIT
compatibility: opencode
metadata:
  category: workflow
  scope: website
---

# Skill: update-gratis-modelle

Pflegt die Daten unter `docs/Recherche/gratis-modelle/` und den Inhalt von
`website/content/gratis-modelle.md`. **Die Seite selbst schreibt nicht du** —
sie wird von `scripts/gratis-modelle/render.mjs` aus den Daten erzeugt. Du
kuratierst JSON und sammelst Fundstellen. Nicht committen (das macht der Runner)
und keine anderen Dateien anfassen.

## Ablauf

0. **Kontext lesen.** Lies zuerst `docs/Recherche/gratis-modelle/quellen.md`
   (Zugriffsmatrix + Suchprotokoll). Was dort als unbrauchbar dokumentiert ist
   (Reddit, SearXNG-`site:`-Filter, `time_range`, Kategorie `it`), nicht erneut
   versuchen. Ohne Runner: `node scripts/gratis-modelle/harvest.mjs` ausführen.

1. **Delta lesen.** `<workdir>/delta.md` (Abschnitte Neu / Weg / Geändert)
   bestimmt den Umfang deiner Arbeit: nur neue und geänderte Modelle brauchen
   Katalogpflege; für neue Modelle lohnt eine Fundstellen-Recherche.

2. **Allgemeine Recherche (Pflicht).** Führe mehrere allgemeine Websuchen durch
   (searxng_search, Kategorie `general`): neue Gratis-Angebote, neue Stealth-
   Modelle, neue Anbieter, geänderte Free-Tier-Bedingungen. Ziel: Kandidaten
   für `anbieter.json` (nur mit offizieller Quelle aufnehmen) und Kontext für
   Steckbriefe. Halte dich an 8–12 Suchen; Qualität vor Menge.

3. **Fundstellen sammeln (Foren).** Für neue Modelle und die Kern-Anbieter:
   - HN Algolia: `https://hn.algolia.com/api/v1/search?query=…&tags=comment`
     (Suchbegriffe URL-kodieren; `numericFilters=created_at_i>…` kodieren).
   - GitHub: `gh api search/issues -f q='"<anbieter>" free in:comments
     created:>…'` — am wertvollsten für 429-Muster und „Modell weg“.
   - Hugging Face: `https://huggingface.co/api/models/<repo>/discussions?p=0`.
   - **Reddit: nicht** (kein Zugang, siehe `quellen.md`).
   Schreibregeln: eine Zeile JSON pro Fund in `fundstellen.jsonl` (nur anhängen,
   nie umsortieren); `aussage` ist deine eigene Paraphrase (≤300 Zeichen);
   `zitat` optional (≤200 Zeichen); **kein Autor** speichern; `umgebung` muss
   stimmen — lokale Messungen (`lokal`) und `unklar` landen nie auf der Seite;
   `art` ehrlich wählen (`messung` nur mit nachvollziehbarem Aufbau).

4. **Katalog pflegen** (`katalog.json`):
   - Neue Modelle aus dem Delta: Eintrag mit `name` (deutsch lesbar), `firma`,
     `art`, `kontext` (bei kuratierten Anbietern), `parameter` + `parameter_quelle`
     (aus dem Snapshot-Vorschlag: HF-Link oder „Modellname“), `faehigkeiten`.
   - **`coding` nur mit `coding_quelle`** (offizielle Seite, die das Modell als
     Coding-fähig nennt). Kein Bauchgefühl.
   - `beschreibung` (1–3 Sätze, eigener Wortlaut, Du-Form) für die Steckbriefe —
     max. 40 Steckbriefe werden gerendert, bevorzugt Kern-Anbieter.
   - `benchmark` nur mit Quelle; Hersteller-Benchmarks als solche kennzeichnen.
   - Modelle unter „Weg“: `status: "weg"` (Eintrag bleibt als Historie).
   - `last_seen` aller wieder gesehenen Modelle auf heute setzen.
   - OpenCode-Datenschutz-Ausnahmen je Modell prüfen (Abschnitt „Privacy“ in
     `https://opencode.ai/docs/zen/`) und die `datenschutz`-Overrides aktuell halten.

5. **anbieter.json** nur bei belegter Änderung: `gelistet` → `geprueft`
   (dann Quelle + Stand pflegen), oder `ausgeschlossen` mit Grund. Zugangsfelder
   (Konto/Karte/Client) einzeln belegen; `unbekannt` ist erlaubt und ehrlich.

6. **`leitung.womit_anfangen`** bei Bedarf aktualisieren: 3–6 Bullets, jede
   Aussage muss aus den Tabellen belegbar sein.

7. **quellen.md:** eine Zeile ins Suchprotokoll (Datum, Anfrage, Werkzeug,
   Ergebnis). Neue Erkenntnisse über Zugriffswege gehören in die Zugriffsmatrix.

8. **Validieren.** `node scripts/gratis-modelle/validate.mjs` muss „sauber“
   melden — bei Befunden beheben, nicht umgehen. Danach darf der Runner
   `render.mjs` laufen lassen.

## Grenzen

- Keine Zahlen erfinden: tok/s nur mit Quelle, sonst `k. A.`; Parameter nur aus
  Hugging Face, Modellname oder offizieller Seite (Herkunft im Feld behalten).
- Kein Reddit-Scraping, keine lokalen Modelle, keine Abo-„Gratis“-Anbieter.
- Nur die vier Daten-Dateien + `quellen.md` anfassen. Die Seite, Tests, Runner:
  Tabu.
- Öffenliche Fläche: nur belegte Fakten; Meinungen stehen als gekennzeichnete
  Fundstellen mit Link, nie als Tatsache.

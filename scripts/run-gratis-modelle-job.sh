#!/usr/bin/env bash
# Wöchentlicher Gratis-Modelle-Job (Issue #67):
#   harvest (offizielle Endpoints, kein LLM) → opencode-Websuche (Skill
#   update-gratis-modelle) → validate → render → Gates → Commit/Push → Deploy.
# Läuft per systemd-Timer `update-gratis-modelle.timer` als User grafg (kik).
set -euo pipefail

REPO="/home/grafg/repos/Die-Spengergasse/KI-Kustodiat"
BRANCH="main"
TARGET="website/content/gratis-modelle.md"
WORKDIR="/tmp/kik-gratis-modelle"
# Der Agent darf nur diese Dateien anfassen (Sicherheitsnetz unten):
ERLAUBT="${TARGET}|docs/Recherche/gratis-modelle/anbieter.json|docs/Recherche/gratis-modelle/katalog.json|docs/Recherche/gratis-modelle/fundstellen.jsonl|docs/Recherche/gratis-modelle/quellen.md"

export PATH="${HOME}/.opencode/bin:/usr/local/bin:/usr/bin:/bin"
cd "${REPO}"

echo "[gratis] $(date -Is) Start"

# 1. Frischer Stand (bei lokal geändertem Baum bricht das ab — bewusst).
git pull --ff-only origin "${BRANCH}"

# 2. Ernte: offizielle Endpoints, kein LLM. Exit 2 = Kernquelle weg → Abbruch,
#    die letzte Seite bleibt stehen (nie mit leerer Ernte neu schreiben).
node scripts/gratis-modelle/harvest.mjs --out "${WORKDIR}"

# 3. Kuratierung durch den Agenten (Modell explizit pinnen — siehe #33).
#    Der Agent schreibt NUR die vier Daten-Dateien; die Seite kommt aus render.mjs.
PROMPT="Führe den Skill update-gratis-modelle vollständig aus. Das Delta liegt in ${WORKDIR}/delta.md. Kuratiere anbieter.json, katalog.json und fundstellen.jsonl in DIESEM Lauf und hänge die Suchprotokoll-Zeile an quellen.md an. Node scripts/gratis-modelle/validate.mjs muss am Ende 'sauber' melden. Schreibe NICHT website/content/gratis-modelle.md (das macht der Runner), keine anderen Dateien anfassen, nicht committen, nicht nachfragen."

run_agent() {
  set +e
  opencode run --standalone --model opencode-go/deepseek-v4.1-flash#high "$1"
  local rc=$?
  set -e
  echo "[gratis] opencode rc=${rc}"
}

run_agent "${PROMPT}"

# 4. Validieren — mit einem Retry (wie beim Angebots-Job die Schreibpflicht).
if ! node scripts/gratis-modelle/validate.mjs; then
  echo "[gratis] validate fehlgeschlagen — ein Retry"
  run_agent "${PROMPT} Der vorige Lauf hat validate NICHT bestanden; behebe die gemeldeten Befunde."
  node scripts/gratis-modelle/validate.mjs
fi

# 5. Seite rendern und am mtime prüfen (Schreibpflicht, Muster #63).
MTIME_BEFORE="$(stat -c %y "${TARGET}" 2>/dev/null || echo 0)"
node scripts/gratis-modelle/render.mjs --snapshot "${WORKDIR}" --out "${TARGET}"
if [ ! -s "${TARGET}" ] || ! head -1 "${TARGET}" | grep -q '^# Gratis-Modelle'; then
  echo "[gratis] Seite fehlt oder hat falsche Überschrift — Abbruch"
  exit 1
fi
if [ "$(stat -c %y "${TARGET}")" = "${MTIME_BEFORE}" ]; then
  echo "[gratis] render hat die Seite nicht geschrieben — Abbruch"
  exit 1
fi

# 6. Gates: Vitest + die drei Playwright-Specs (Startseite, generierte Seiten,
#    Gratis-Modelle). Ein Kaputt-Renderer darf nicht deployen.
(cd app && npm test >/dev/null)
(cd app && npx playwright test tests/gratis-modelle.spec.ts tests/home.spec.ts tests/pages.spec.ts)

# 7. Sicherheitsnetz: der Agent darf nur die erlaubten Dateien anfassen.
UNEXPECTED="$(git status --porcelain | grep -Ev "^.. (${ERLAUBT})$" || true)"
if [ -n "${UNEXPECTED}" ]; then
  echo "[gratis] Warnung: unerwartete Änderungen, breche ab:"
  echo "${UNEXPECTED}"
  exit 1
fi

# 8. Committen — nur bei echter Inhaltsänderung; ohne Änderung ist der Lauf
#    gültig (Ernte und Gates gelaufen), dann kein Commit und kein Deploy.
if git diff --quiet -- "${TARGET}" docs/Recherche/gratis-modelle/; then
  echo "[gratis] Inhalt unverändert — fertig (ohne Deploy)"
  exit 0
fi

git add "${TARGET}" docs/Recherche/gratis-modelle/
git commit -m "web: Gratis-Modelle aktualisiert ($(date +%F)) (#67)"
git push origin "${BRANCH}"

# 9. Deploy (baut neu und rollt das Release aus — Issue #51).
"${REPO}/scripts/deploy-app.sh"

echo "[gratis] $(date -Is) fertig"

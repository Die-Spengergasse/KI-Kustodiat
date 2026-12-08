# Persistence Log

## 2026-12-08 (Nachlauf 2, Session-Schluss #67)
* **Update**: [pitfalls/tooling-git-ops.md](pitfalls/tooling-git-ops.md) — drei Werkzeug-Befunde: `node --test <dir>` scheitert auf Node 24 (Dateien explizit angeben), `toLocaleString('de-AT')` gruppiert ICU-abhängig mit schmalen Leerzeichen (eigene Gruppierung für generierte Dateien), Backticks in `git commit -m` werden shell-ausgeführt (Message via `-F`-Datei).
* **Update**: [Recherche/gratis-modelle/quellen.md](../Recherche/gratis-modelle/quellen.md) (Repo-Daten, kein OKF-File) — offizielle Reddit-Data-API-Rahmen für den späteren Adapter ergänzt (OAuth Pflicht, 100 QPM Free-Tier, UA-Format, Retention-Regel ≤48 h/kein Autor).
* **Update**: [CONVENTIONS.md](CONVENTIONS.md), [state/completed-2026.md](state/completed-2026.md), neu [state/index.md](state/index.md) — erster okf-check-Lauf (Sidecar im Skill, opencode-helpers nach Pull `bf9c7a3`): defekter `plan.md`-Link im Archiv repariert, veraltete plan.md-Nennung in CONVENTIONS durch gratis-modelle.md (Renderer, #67) ersetzt, fehlendes state/index.md angelegt. Ergebnis: **OK, 81 concepts, 0 warnings** (hosts/-Level bewusst nicht vorhanden — Host-Wissen liegt im internen Repo, #37).

## 2026-12-08 (Nachlauf, #67 geschlossen)
* **Update**: [STATE.md](STATE.md), [HANDOFF.md](HANDOFF.md) — Issue #67 geschlossen; Probejob (manuell, 08:48–08:59) grün mit Commit `90ebd91`: Agent ergänzte im Lauf selbst die offenen NVIDIA-Katalogeinträge (Katalog 71 Einträge) und 5 Fundstellen; offen bleiben Reddit-Unlock (User-Aktion) und Rest-Belege (NVIDIA-Credits, Cloudflare-Modelle, tok/s).

## 2026-12-08
* **New**: [decisions/2026-12-08-gratis-modelle-seite-mit-ernte-und-fundstellen.md](decisions/2026-12-08-gratis-modelle-seite-mit-ernte-und-fundstellen.md) — Gratis-Modelle-Seite (#67): Ernte ohne LLM → Agent kuratiert → Renderer schreibt; Aufnahmeregel „gehostet + ohne Bezahlschritt", Fundstellen-Archiv mit `umgebung`-Trennung, Reddit nicht angebunden.
* **Update**: [STATE.md](STATE.md), [HANDOFF.md](HANDOFF.md), [state/completed-2026.md](state/completed-2026.md) — Gratis-Modelle-Seite live (#67): Route, Pipeline, Timer Di 06:00, 6 geprüfte Anbieter / 44 Modelle; offen = Reddit-Unlock (User-Aktion) und Rest-Belege beim ersten Timer-Lauf.
* **Update**: [pitfalls/searxng-search.md](pitfalls/searxng-search.md) — `site:`/`time_range`/Kategorie `it` unbrauchbar (#67); Kette kann still komplett ausfallen (0 Treffer bei erfolgreichem Tool-Call) — Direktabruf der Offizialseiten als Ausweichweg.
* **Update**: [pitfalls/website-deploy-nginx.md](pitfalls/website-deploy-nginx.md) — wöchentlich generierte Seiten brauchen `linksMustContain` statt exakter Playwright-Linklisten (#67, Drift seit #62); externe `.md`-URLs in Selektoren und content.test ausschließen.
* **Update**: [pitfalls/research-market.md](pitfalls/research-market.md) — `models.dev` nur zur Anbieter-Entdeckung (OpenCode 57 vs. 12 offiziell; Preis 0 ≠ gratis), Foren-Zugriffsmatrix von kik, Free-Tier-Kipplagen (GitHub Models eingestellt, Mistral/HF-Credit entfallen, Cerebras mit Zahlungsmethode).
* **Update**: [index.md](index.md) — Concept-Zähler `decisions/` von 54 auf 55.
* **Update**: [DECISIONS.md](DECISIONS.md), [decisions/index.md](decisions/index.md) — Router-Eintrag für die neue Entscheidung.

## 2026-11-20
* **Update**: [STATE.md](STATE.md), [HANDOFF.md](HANDOFF.md), [state/completed-2026.md](state/completed-2026.md) — Admin-Guthaben-GUI live (#64, Release `20261120T131205Z`), inkl. Befund `budget_reset_at` = naive UTC.
* **New**: [decisions/2026-11-20-admin-aufladung-additive-gutschrift.md](decisions/2026-11-20-admin-aufladung-additive-gutschrift.md) — Admin-Aufladung ist `max_budget += X` über `/user/update`, verbucht in `portal.credit_grant`, kein Spend-Reset; API unter `/api/credit`, weil nginx `/api/admin*` blockt (#64).
* **Update**: [pitfalls/litellm-gateway.md](pitfalls/litellm-gateway.md) — „Die Admin-GUI schreibt denselben Weg, nicht daneben": `updateUserBudget` ohne `budget_duration`, Ledger mit `resets_at`, 409/502-Verhalten, `/api/credit` statt `/api/admin` (#64).
* **Update**: [pitfalls/whisper-stt.md](pitfalls/whisper-stt.md) — Entsperren primär über `/tokens/admin`, Curl-Runbook nur noch Notfall (#64).
* **Update**: [index.md](index.md) — Concept-Zähler `decisions/` von 53 auf 54.
* **Update**: [pitfalls/whisper-stt.md](pitfalls/whisper-stt.md) — „Ein erschöpftes Monatsbudget sperrt den ganzen Account, nicht nur das Diktat": belegter Fall `grafg` (5,0006 $ / 5 $ → 429 auf allen Keys bis `budget_reset_at`) plus SDK-Retry-Loop als Lastquelle (#49).
* **Update**: [pitfalls/litellm-gateway.md](pitfalls/litellm-gateway.md) — „Budget nur über die Admin-API, nie per SQL": warmer Cross-Pod-Zähler `spend:user:<id>` in Redis, Invalidation durch `/user/update`, Reconcile-Vorbehalt aus #49.
* **Update**: [index.md](index.md) — Concept-Zähler `decisions/` von 52 auf 53 nachgezogen (Eintrag 2026-11-13 kam nach der letzten Regenerierung).

## 2026-11-13
* **Update**: [pitfalls/tooling-git-ops.md](pitfalls/tooling-git-ops.md) — „Agent-Job ohne Artefakt-Gate endet mit `rc=0` ohne Ergebnis": `git diff --quiet` ist kein Erfolgsnachweis, Schreibvorgang per `stat -c %y` prüfen (#63).
* **Update**: [HANDOFF.md](HANDOFF.md) — Punkt 0g (Durchsatz-Angabe) erledigt und aus den offenen Aufgaben entfernt; [STATE.md](STATE.md) Fokus auf #63; [state/completed-2026.md](state/completed-2026.md) ergänzt.
* **Creation**: [decisions/2026-11-13-angebotsseite-zeigt-bandbreite-und-parallelitaet.md](decisions/2026-11-13-angebotsseite-zeigt-bandbreite-und-parallelitaet.md) — Bandbreiten-Spalte und fester Parallelitäts-Block liegen im Generator (`.opencode/skills/update-offers/SKILL.md`), nicht in der wöchentlich neu erzeugten Seite (#62).
* **Update**: [DOMAIN.md](DOMAIN.md) — Hardware-Tabelle von 2026-06-24 (Strix Halo 96 GB, M4 Pro, M3 Ultra, 4× Mac Mini) auf den Stand der Angebotsseite 2026-11-13 gezogen (PRO 495, EVO-X3, MS-S1 Max, DGX Spark, M5 Max, M5 Ultra) plus Parallelitäts-Regel; `generated`/`verified` gebumpt.
* **Update**: [decisions/index.md](decisions/index.md), [DECISIONS.md](DECISIONS.md) (Datums-Link), [state/completed-2026.md](state/completed-2026.md) (Abschluss-Eintrag).

## 2026-11-07
* **Creation**: [tips/](tips/index.md) — [TIPS.md](TIPS.md) in 6 Themen-Buckets gruppiert (317 Zeilen wortgleich, Schnitt an Abschnittsgrenzen); TIPS.md ist jetzt Overview (#61).
* **Creation**: [state/completed-2026.md](state/completed-2026.md) — 85 Completed-Bullets unverändert aus [STATE.md](STATE.md) ausgelagert; STATE bleibt narrativ (Focus/Pending/Blockers/Next) und verweist aufs Archiv (Stufe 2, Phase 3, #60).
* **Creation**: [pitfalls/](pitfalls/index.md) — 95 Fallstricke in 10 Themen-Buckets verteilt (Bullets wortgleich); [PITFALLS.md](PITFALLS.md) ist jetzt Overview (Stufe 2, Phase 2, #60).
* **Creation**: [decisions/](decisions/index.md) — 52 Entscheidungen als je eigenes Concept (`type: Decision`, Datum-Slug, Issue-Sources); [DECISIONS.md](DECISIONS.md) ist jetzt Overview mit Datums-Links, „In Evaluierung" bleibt dort (Stufe 2, Phase 1, #60).
* **Update**: Migration aller 9 Concept-Files auf OKF v0.2 (Frontmatter-Envelope je Datei; Body unverändert).
* **Creation**: Established [log.md](log.md) und [index.md](index.md) als OKF-reservierte Filenames.
* **Update**: Persistence-Run nach der Umstellung — [STATE.md](STATE.md), [DECISIONS.md](DECISIONS.md) (2 Einträge), [CONVENTIONS.md](CONVENTIONS.md) (Section „Wissensbasis"), [PITFALLS.md](PITFALLS.md) (2 Einträge), [ARCHITECTURE.md](ARCHITECTURE.md) (Knowledge-Tabelle), [HANDOFF.md](HANDOFF.md); [index.md](index.md) regeneriert (Inhalt unverändert gültig).
* **Update**: [CONVENTIONS.md](CONVENTIONS.md) — Split-Kriterien und weiche Größenmarke für die Wissensbank verankert (opencode-helpers#129, Issue #59).

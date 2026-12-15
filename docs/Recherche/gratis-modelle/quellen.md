# Quellen und Suchprotokoll — Gratis-Modelle

Dieses Dokument ist das Gedächtnis der Recherche: wie die Quellen erreichbar sind,
was nicht geht, und wonach gesucht wurde. Der wöchentliche Job liest es zuerst und
hängt unten an. Die Daten selbst liegen in `anbieter.json`, `katalog.json` und
`fundstellen.jsonl` (Schema und Regeln: Skill `update-gratis-modelle`).

## Zugriffsmatrix (geprüft 2026-12-08, Host kik)

| Quelle | Zugang | Befund |
|---|---|---|
| OpenRouter Models-API | `https://openrouter.ai/api/v1/models`, kein Key | ✅ stabil; Gratis-Erkennung über `pricing.prompt/completion == 0`; Achtung: `openrouter/free` ist ein Router-Alias, kein Modell |
| OpenCode Console | `https://opencode.ai/inference/v1/models`, kein Key | ✅ 111 Modelle mit Kosten, Kontext, Modalitäten; Free = `cost.text.input.price === 0` |
| NVIDIA | `https://integrate.api.nvidia.com/v1/models`, kein Key | ✅ 32 Modelle, aber nur `id`/`owned_by` — Modalitäten und Kontext fehlen |
| Hugging Face Model-API | `https://huggingface.co/api/models/<repo>` | ✅ Parameter aus `safetensors.total`; gated Repos antworten 401; Redirects folgen |
| Hacker News | `https://hn.algolia.com/api/v1/search?…&tags=comment` | ✅ strukturiert, datierbar; `numericFilters` muss URL-kodiert sein |
| GitHub | `gh api search/issues -f q="… in:comments"` | ✅ Search-Limit 30/Minute; Token liegt unter `~/.config/gh/hosts.yml` |
| HF Discussions | `https://huggingface.co/api/models/<repo>/discussions?p=0` | ✅ 200 |
| Reddit HTML | `reddit.com` mit Browser-UA | ❌ Bot-Challenge (Proof-of-Work-Formular), robots.txt `Disallow: /` |
| Reddit JSON/RSS | `…/search.json`, `search.rss` | ❌ 403/404; OAuth-App-Registrierung scheitert derzeit („Max clients have been reached“, 2026-12-08) |
| SearXNG (Schulinstanz) | `searxng_search`-Tool | ⚠ `site:`-Filter wirkt nicht (Treffer kommen von fremden Domains), `time_range` lieferte 0 Treffer, Kategorie `it` liefert Docker-Hub-Müll — nur Kategorie `general`, ohne `site:` verwenden. Stand 2026-12-08 liefert `bing` zwar Antworten, aber fast nur generische Startseiten; Modellnamen-Queries („Nemotron 3.5 Lightning“, „Minimax M3.1 Flash“, „poolside Laguna“, „StepFun STEP 5“, „Inkling“) kommen mit 0 Treffern zurück |
| `models.dev/api.json` | öffentlich | ⚠ **nur zur Anbieter-Entdeckung**: 329 Provider, aber OpenCode dort 57 „Gratis“-Modelle gegenüber 12 offiziell; Preis 0 heißt nicht „für alle gratis“ |

Unlock-Pfad Reddit: alte OAuth-Apps unter `reddit.com/prefs/apps` widerrufen oder
eine bestehende „script"-App wiederverwenden; dann Client-ID/Secret in eine Env-Datei
auf kik (nie ins Repo) und den Reddit-Adapter im Skill nachziehen.

Offizielle Rahmenbedingungen für den späteren Adapter (Reddit Data API Wiki,
Stand 11.05.2026, geprüft über Wayback-Kopie 2026-12-05): OAuth ist Pflicht
(Undefinierte Clients werden gedrosselt/geblockt), Free-Tier = **100 Queries pro
Minute je OAuth-Client-ID** (gleitendes 10-Minuten-Fenster), User-Agent-Format
`<platform>:<app-id>:<version> (by /u/<name>)`. robots.txt gilt laut Reddit
ausdrücklich „for search engines, not Data API users" — der API-Weg ist der
saubere. **Retention-Regel**: gelöschte Inhalte müssen auch bei uns gelöscht
werden (empfohlen routinemäßig ≤48 h; Aufbewahren gelöschter Inhalte ist
Vertragsverstoß). Deshalb: Standard ist die Paraphrase, Zitat optional kurz,
kein Autor speichern, und jeder Lauf prüft aktive Fundstellen auf
`[removed]`/404 (`status: "entfernt"`).

## Suchprotokoll

| Datum | Anfrage | Werkzeug | Ergebnis |
|---|---|---|---|
| 2026-12-08 | OpenRouter-Model-API, OpenCode-Endpoint, NVIDIA-Endpoint | curl | Erste Ernte: 15 Preis-0-Einträge (11 echte `:free` + Vorschauen + Alias), 12 OpenCode-Free, 32 NVIDIA |
| 2026-12-08 | HN-Kommentare „openrouter free models“ / „opencode zen free“ / „free LLM API no credit card“ | HN Algolia | 57/9/2 Treffer, keine tok/s-Messungen; 3 Fundstellen übernommen |
| 2026-12-08 | SearXNG `site:reddit.com …`, `time_range`-Varianten, Kategorie `it` | searxng_search | unbrauchbar (siehe Zugriffsmatrix) — nicht wiederholen |
| 2026-12-08 | OpenRouter Limits-Doku, OpenCode Console-Doku, Groq Rate-Limits, Google Rate-Limits, Cerebras Rate-Limits, Reddit Data API Wiki (Wayback-Kopie 2026-12-05) | webfetch | Limits und Bedingungen der Kern-Anbieter belegt; Details je Anbieter in `anbieter.json` |
| 2026-12-08 | NVIDIA llms.txt + Trial-ToS, OpenRouter Privacy/Provider-Logging, Groq/Cerebras Model-Seiten (tok/s), Google Pricing, GitHub Models, Mistral Billing, Cloudflare Workers-AI Pricing, HF Inference-Providers Pricing (beide Recherche-Subagents) | webfetch | **Cerebras fällt raus** (Trial nur mit hinterlegter Zahlungsmethode); **GitHub Models eingestellt (30.07.2026)**; **Mistral: kein Gratis-API-Plan mehr**; **HF: kein Free-Credit mehr**; NVIDIA offiziell ohne Kreditkarte; OpenRouter routet Free-Anfragen standardmäßig auch zu Trainings-Anbietern; Groq nennt 500 tok/s für gpt-oss-120b; Google Free-Tier-Modellliste belegt (Bildgenerierung nur im UI) |
| 2026-12-08 | SearXNG-Hauptkette (bing/yahoo/braveapi) bei allen Subagent-Queries | searxng_search | **0 Treffer — Kette ausgefallen**; alle Belege stammen aus direkten Abrufen der Offizialseiten. Vor künftigen Läufen Instanz-Gesundheit prüfen (`searxng_search`-Smoke-Test), sonst nur Direktabruf |
| 2026-12-08 | 12 allgemeine Suchen (u. a. „free LLM API no credit card 2026“, „Gemma 4 open weights“, „openrouter/free router“, „OpenCode Zen free stealth models“, „NVIDIA Cosmos Reason2“), HN-Kommentare „Nemotron 3.5“ / „poolside Laguna“ / „MiniMax M3“ / „openrouter free“, GitHub-Suche zu 429 bei `:free` und zu NIM-Parametern, HF-Modellkarten und -Discussions der 25 neuen NIM-Modelle | searxng_search, HN Algolia, `gh api -X GET search/issues`, HF Model-API | SearXNG: Kette antwortet, Index liefert aber nur generische Startseiten oder 0 Treffer — kein verwertbarer Beleg. HF-Modellkarten liefern Parameter/Fähigkeiten der neuen NIM-Modelle (gated Repos antworten 401: `nvclip`, `nemotron-3.5-embed-*`, `gliner2-pii`, `ising-calibration`); 5 Fundstellen übernommen (OpenRouter-429 bei beiden Gemma-4-Gratisvarianten, NIM-400 bei `enable_thinking`, drei HN-Erfahrungen) |
| 2026-12-15 | 10 allgemeine Suchen (u. a. „free LLM API no credit card 2026“, „Muse Ember 1.1 Meta free model“, „GLM 5.3 Z.ai free OpenRouter“, „Flint 1.1 Recursive free coding model“, „Qwen4 35B A3B NVIDIA NIM“, „Inkling 2 MINI Thinking Machines“), HN-Kommentare „Muse Ember 1.1“ / „GLM 5.3 free“ / „Flint 1.1 free“ / „Qwen4 free“ / „Inkling 2 Mini“ / „openrouter free rate limit“ / „opencode free rate limit“ / „nvidia nim rate limit“, GitHub-Suche zu 429/Free-Limits und Muse Ember/Flint 1.1, HF-Modellkarten und -Discussions zu GLM 5.3 / Inkling 2 Mini / Flint 1.1 / Qwen4 35B A3B sowie OpenRouter-, OpenCode- und NVIDIA-Model-APIs und OpenCode-Privacy-Doku | searxng_search, HN Algolia, `gh api search/issues`, HF API, webfetch/curl | SearXNG liefert weiter fast nur generische Startseiten oder 0 Treffer (nur Qwen4- und OpenRouter-Treffer verwertbar); Belege direkt über Offizialseiten/APIs. Parameter/Kontext aus HF-Karten/Konfigs (GLM 5.3 753 Mrd., Flint 1.1 39,8 Mrd./2,5 Mrd. aktiv, Qwen4 35B/3B aktiv, Inkling 2 Mini 26,4 Mrd./5,4 Mrd. aktiv; je 1M Kontext außer Flint 262.144); OpenCode-Privacy: Muse Ember 1.1 Free ohne Training aber 30 Tage Speicherung (Go-API meldet laut Issue gegenteilig training: true), Flint 1.1 Free mit Trainingsnutzung und 30 Tagen; 4 Fundstellen ergänzt (OpenCode-Limits/Client-Gate, Muse-Ember-API-Widerspruch, flint-40b-free tot, Flint-1.1-Reasoning-Content) |

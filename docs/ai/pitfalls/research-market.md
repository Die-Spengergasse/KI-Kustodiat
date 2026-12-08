---
type: Pitfalls
title: "Pitfalls — Recherche, Markt und Preise"
description: "Anbieter-, Preis-, Lizenz- und Datenschutz-Recherche veraltet schnell."
tags: [ki-kustodiat, pitfalls, research-market]
generated: { by: opencode/knowledge-persistence, at: 2026-12-08T09:10:00Z }
verified: { by: opencode/knowledge-persistence, at: 2026-11-07T21:13:47Z }
status: stable
---

# Recherche, Markt und Preise — Pitfalls

- **GitHub Discussions: Kategorien via GraphQL nicht verwaltbar** — das Schema kennt keine `create/update/deleteDiscussionCategory`-Mutationen (nur Discussion-/Kommentar-Operationen). Umbenennen/Anlegen/Sortieren nur über die Web-UI (`discussions/categories`, Admin-Rechte nötig).
- **Cisco-`secure-web`-Proxy-URLs in Dokumenten verrotten**: Links, die per Mail/E2 aus Proxy-Redirects kopiert werden (`secure-web.cisco.com/<token>/https%3A//...`), sind an das eigene Konto gebunden und funktionieren für niemanden sonst — immer die echte Ziel-URL dekodieren und eintragen.
- **Hardware-Entscheidung blockiert Setup**: Ohne finale Hardware kann vLLM-Konfiguration nicht abgeschlossen werden
- **ROCm vs. CUDA**: AMD-Optionen sind günstiger, aber ROCm-Ökosystem ist weniger ausgereift als CUDA
- **Gemma 4 Lizenz**: Apache 2.0, aber SuperGemma 4 Uncensored ist ein Community-Derivat – Policy für Schulumgebung klären
- **SSO-Integration**: Auth hängt an Schul-IdM – Koordination mit ZID nötig
- **Tool Calling Zuverlässigkeit**: Nicht alle Modelle liefern konsistentes Function Calling für SearXNG – evaluieren vor Deployment
- **Preise veralten schnell**: Hardware- und API-Preise ändern sich monatlich. Alle Preisangaben mit Datum versehen (DOMAIN.md). Stand 2026-06-24 als Referenz notiert.
- **China-Datenschutz**: DeepSeek, SiliconFlow, Kimi, GLM sind chinesische Anbieter. DSGVO-konformer Betrieb ungeklärt. On-Premise oder EU-Anbieter (Hetzner, OVHcloud, Gcore, Mistral) sind der sichere Weg.
- **China-Datenschutz — Lösung via EU-Router (2026-08-13)**: Direkt-APIs von DeepSeek/SiliconFlow/Kimi/GLM sind **Tier 4** (nicht DSGVO-konform): Daten auf chinesischen Servern, kein EU-Controller/Zwischenstufe, italienische Garante-Sperre bei DeepSeek. Lösung: EU-Router wie **Cortecs** (Tier 1, Wien, EU-native Clouds Scaleway/OVH/IONOS, ISO 27001, DPA, No-Training) hostet dieselben Modelle EU-souveran. Siehe `docs/Recherche/cortecs-provider-evaluation.md` für vollständige DSGVO-Tier-Klassifikation (Tier 1: Cortecs, Azure OpenAI; Tier 2: Anthropic/OpenAI/Together/Fireworks; Tier 3: OpenRouter; Tier 4: Direct-China).
- **ChatGPT Edu-Preis unsicher**: Quellen widersprechen sich ($10/Schüler/Jahr vs. $10/Schüler/Monat). Letzteres angenommen für Berechnungen. Vor Vertrag klären.
- **GPU-DRAM-Preisschock**: LPDDR5x-Knappheit hat DGX-Spark- und Hetzner-Preise 2025/26 steigen lassen. Temporär, aber aktuell real.
- **Gemma-4-Kontextlängen sind Architektur-Eigenschaft**: e4b/e2b = 128K nativ; 12b/26b/31b = 256K. `PARAMETER num_ctx` über die Trainings-Grenze hinaus → Qualitätsverfall jenseits der Grenze (RoPE-Positionen ungesehen in Training) + verschwendeter KV-Cache.
- **`models.dev` ist zur Modell-Ernte unbrauchbar — nur zur Anbieter-Entdeckung (gemessen 2026-12-08, #67)**: Dort standen für OpenCode 57 „Gratis"-Modelle, offiziell (`opencode.ai/inference/v1/models`) sind es 12; NVIDIA 31 gegenüber 32 im offiziellen Endpoint. `cost = 0` heißt „kein Preis pro Token", nicht „für alle gratis" (GitLab Duo, Vercel-Gateway-Credits und diverse „-coding-plan"/„-token-plan"-Provider sind Abo-Pauschalen; `-cn`-Varianten sind China-only). Hierarchie: offizieller Endpoint → offizielle Doku → models.dev nur als Kandidatenliste. Auch „Gratis-Kontingente" bezahlter Anbieter (Groq Free Plan, Google Free Tier) haben dort Preis > 0 und würden eine reine Preis-0-Ernte verfehlen.
- **Foren-Zugriff von kik (gemessen 2026-12-08, #67 — Matrix in `docs/Recherche/gratis-modelle/quellen.md`)**: ✅ HN Algolia (`hn.algolia.com/api/v1`, `numericFilters` URL-kodieren), `gh api search/issues` (30 Anfragen/Minute), HF-Discussions-API. ❌ Reddit komplett (HTML = Proof-of-Work-Challenge, JSON/RSS 403/404, robots.txt `Disallow: /`; OAuth-App-Registrierung scheitert derzeit mit „Max clients have been reached"). Foren liefern Erfahrung/Probleme, aber kaum tok/s-Messungen — Anbieterangaben (z. B. Groq: 500 tok/s für gpt-oss-120b) sind die bessere Quelle für Geschwindigkeit.
- **Free-Tier-Landschaft kippt in Monaten (belegt 2026-12-08, #67)**: GitHub Models seit 30.07.2026 komplett eingestellt; Mistral hat keinen Gratis-API-Plan mehr („Free mode" = nur Vibe); Hugging-Face-Inference-Credit für Free-Accounts entfallen; Cerebras-Free-Trial gibt es erst nach hinterlegter Zahlungsmethode. Jeder „gratis"-Status auf der Seite braucht Quelle + Stand-Datum; Wegfälle werden im `anbieter.json` mit Grund dokumentiert, nicht still gelöscht.

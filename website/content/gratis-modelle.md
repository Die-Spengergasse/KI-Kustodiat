# Gratis-Modelle

_Aktualisiert: 2026-12-15._

Diese Seite listet, wo du **kostenlose KI-Modelle über eine gehostete API** nutzen
kannst — Gratis-Modelle mit Preis 0 und Gratis-Kontingente (Free Tiers) bezahlter
Anbieter. Alles hier läuft ohne Kreditkarte und ohne eigene GPU. Lokal betriebene
Modelle (eigene Hardware, llama.cpp, Ollama und Ähnliches) sind bewusst **nicht**
Teil der Seite.

Wie du einen Anbieter konkret anbindest, steht in der
[Anleitung Open WebUI](anleitung/openwebui.md) (Chat im Browser) und in der
[Anleitung Tokens](anleitung/tokens.md) (Chat und Coding über die Schul-API).

## Womit anfangen

- Coding im eigenen Editor: OpenCode Console — die Free-Modelle laufen nur im OpenCode-Client, die Anmeldung genügt.
- Eigene Skripte und Werkzeuge: OpenRouter mit einem :free-Modell — OpenAI-kompatibel, 50 Anfragen pro Tag ohne Guthaben.
- Sprache zu Text: Whisper large-v3 bei Groq im Free Plan (7.200 Audio-Sekunden pro Tag).
- Besonders großer Kontext: Nemotron 3.5 Lightning oder GLM 5.3 bei OpenRouter mit rund einer Million Token.
- Im Browser ohne Einrichtung: Google AI Studio — Free Tier mit Chat, Sprachausgabe, Spracherkennung und Embeddings; die Gratis-Inhalte dürfen zum Produkttraining genutzt werden.

## Anbieter

### Geprüfte Anbieter

Zugang ohne Bezahlschritt ist hier mit Quelle belegt.

| Anbieter | Was gratis ist | Zugang | Limits | Datenschutz | Stand | Quelle |
|---|---|---|---|---|---|---|
| OpenRouter | Gratis-Varianten (:free) bekannter offener Modelle, dazu Stealth- und Preview-Modelle zum Ausprobieren | OpenAI-kompatible API — Ein Konto genügt; mehr Gratis-Anfragen pro Tag gibt es erst mit gekauftem Guthaben | 20 Anfragen/Minute; 50 Anfragen/Tag unter 10 gekauften Credits, sonst 1000/Tag | ⚠ Trainingsnutzung belegt — [Quelle](https://openrouter.ai/docs/guides/privacy/provider-logging.md) | 2026-12-08 | [Quelle](https://openrouter.ai/docs/api-reference/limits) |
| OpenCode Console | Free-Modelle, darunter mehrere Stealth-Modelle großer Labs zum Ausprobieren | nur im OpenCode-Client — Free-Modelle sind bewusst auf den OpenCode-Client beschränkt; bezahlte Modelle gehen aus jedem Client | je Modell unterschiedlich | laut Anbieter keine | 2026-12-15 | [Quelle](https://opencode.ai/docs/zen/) |
| NVIDIA NIM | Trial-Katalog mit Chat-, Coding-, Embedding- und Safety-Modellen (Nemotron, Gemma, Kimi, Mistral Large, Step 5, Laguna u. a.) | OpenAI-kompatible API — Free-Tier für alle Modelle ohne Kreditkarte (build.nvidia.com/llms.txt); Nutzung gilt als Trial und wird protokolliert | Trial-Tier für alle Modelle ohne Kreditkarte; Credit-Höhe nicht offiziell publiziert | ⚠ Speicherung belegt — [Quelle](https://assets.ngc.nvidia.com/products/api-catalog/legal/NVIDIA%20API%20Trial%20Terms%20of%20Service.pdf) | 2026-12-08 | [Quelle](https://docs.api.nvidia.com/nim/) |
| Groq | Free Plan: GPT-OSS 120B/20B, Qwen3.8 27B, Whisper large-v3 (Spracherkennung) | OpenAI-kompatible API — Free Plan dokumentiert; ob die Anmeldung ohne Kreditkarte dauerhaft gilt, ist noch offen | je Modell, z. B. gpt-oss-120b: 30 RPM, 1.000 Anfragen/Tag, 8K TPM, 200K TPD; Whisper: 20 RPM, 7.200 Audio-Sekunden/Tag | k. A. | 2026-12-08 | [Quelle](https://console.groq.com/docs/rate-limits) |
| Google AI Studio (Gemini API) | Free Tier: Chat, Live, TTS, Spracherkennung, Embeddings; Bildgenerierung (Nano Banana) nur im AI-Studio-UI, nicht per API | Gemini API (Google-Konto) — Nutzungsstufe „Free“ ohne Billing; manche Projekte brauchen eine Verifikation | je Modell, nicht mehr statisch publiziert — AI Studio zeigt die aktuellen Limits; publiziert sind z. B. Gemini Decision 1: 200 RPM / 10.000 RPD | ⚠ Trainingsnutzung belegt — [Quelle](https://ai.google.dev/gemini-api/docs/pricing) | 2026-12-08 | [Quelle](https://ai.google.dev/gemini-api/docs/pricing) |

### Warum andere Anbieter fehlen

**Cerebras Inference** (Free-Trial-Guthaben (5 $) gibt es erst nach hinterlegter, verifizierter Zahlungsmethode — kein Zugang ohne Bezahlschritt) · **GitHub Models** (seit 30.07.2026 komplett eingestellt — Playground, Modellkatalog und Inferenz-API sind für alle Kunden entfernt) · **Mistral (EU/FR)** (kein Gratis-API-Plan mehr — „Free mode“ umfasst nur Vibe-Nutzung, API nur mit vorab gekauften Credits) · **Hugging Face Inference Providers** (Gratis-Credit für Free-Accounts entfallen — nur PRO ($2/Monat) oder Creditkauf) · **GitLab Duo** (nur im bezahlten GitLab-Abo enthalten) · **Vercel AI Gateway** (Preis 0 in Katalogen bedeutet hier Gateway-Credits/Pauschale, keinen frei zugänglichen Endpunkt) · **QVAC** (lokale Runtime/SDK ohne gehosteten API-Endpoint — lokal betriebene KI ist bewusst ausgeschlossen) · **LM Studio** (lokaler Server (127.0.0.1) — lokal betriebene KI ist bewusst ausgeschlossen)

## Modelle nach Anbieter

### OpenRouter

| Modell | Parameter | Kontext | Fähigkeiten | tok/s | Stand | Quelle |
|---|---|---|---|---|---|---|
| **Flint v1.1** ⚠1 | 40 B — [Quelle](https://huggingface.co/RecursiveSI/flint-v1.1) | 262.144 Token | k. A. | k. A. | 2026-12-15 | [Modellseite](https://openrouter.ai/recursive/flint-v1.1) |
| **Gemma 4 26B A4B** ⚠1 | 26 B (4B aktiv) — [Quelle](https://huggingface.co/google/gemma-4-26B-A4B-it) | 262.144 Token | Bildverstehen | k. A. | 2026-12-15 | [Modellseite](https://openrouter.ai/google/gemma-4-26b-a4b-it) |
| **Gemma 4 31B** ⚠1 | 31 B — [Quelle](https://huggingface.co/google/gemma-4-31B-it) | 262.144 Token | Bildverstehen | k. A. | 2026-12-15 | [Modellseite](https://openrouter.ai/google/gemma-4-31b-it) |
| **GLM 5.3** ⚠1 | 753 B — [Quelle](https://huggingface.co/zai-org/GLM-5.3) | 1.048.576 Token | Coding, Reasoning, Tools | k. A. | 2026-12-15 | [Modellseite](https://openrouter.ai/z-ai/glm-5.3) |
| **LFM 3 1.7B** ⚠1 | 2 B — [Quelle](https://huggingface.co/LiquidAI/LFM3-1.7B) | 262.144 Token | k. A. | k. A. | 2026-12-15 | [Modellseite](https://openrouter.ai/liquid/lfm-3-1.7b) |
| **Lyria 3 Clip (Preview)** (Vorschau) ⚠1 | k. A. | 1.048.576 Token | Audio | k. A. | 2026-12-15 | [Modellseite](https://openrouter.ai/google/lyria-3-clip-preview) |
| **Lyria 3 Pro (Preview)** (Vorschau) ⚠1 | k. A. | 1.048.576 Token | Audio | k. A. | 2026-12-15 | [Modellseite](https://openrouter.ai/google/lyria-3-pro-preview) |
| **Muse Ember 1.1** ⚠1 | k. A. | 1.048.576 Token | Coding, Reasoning, Tools, Bildverstehen, Audio | k. A. | 2026-12-15 | [Modellseite](https://openrouter.ai/meta/muse-ember-1.1) |
| **Nemotron 3 Nano Omni** ⚠1 | 33 B (3B aktiv) — [Quelle](https://huggingface.co/nvidia/Nemotron-3-Nano-Omni-30B-A3B-Reasoning-BF16) | 256.000 Token | Reasoning, Audio, Bildverstehen | k. A. | 2026-12-15 | [Modellseite](https://openrouter.ai/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning) |
| **Nemotron 3 Ultra 550B** ⚠1 | 561 B (55B aktiv) — [Quelle](https://huggingface.co/nvidia/NVIDIA-Nemotron-3-Ultra-550B-A55B-BF16) | 1.000.000 Token | Reasoning | k. A. | 2026-12-15 | [Modellseite](https://openrouter.ai/nvidia/nemotron-3-ultra-550b-a55b) |
| **Nemotron 3.5 Lightning** ⚠1 | 32 B (3B aktiv) — [Quelle](https://huggingface.co/nvidia/NVIDIA-Nemotron-3.5-Lightning-30B-A3B-BF16) | 1.000.000 Token | Reasoning, Tools | k. A. | 2026-12-15 | [Modellseite](https://openrouter.ai/nvidia/nemotron-3.5-lightning) |
| **Nemotron 3.5 Super VL** ⚠1 | 124 B (12B aktiv) — [Quelle](https://huggingface.co/nvidia/NVIDIA-Nemotron-3.5-Super-VL-120B-A12B-BF16) | 1.000.000 Token | Reasoning, Bildverstehen | k. A. | 2026-12-15 | [Modellseite](https://openrouter.ai/nvidia/nemotron-3.5-super-vl) |
| **ToolCall** ⚠1 | k. A. | 1.000.000 Token | Tools | k. A. | 2026-12-15 | [Modellseite](https://openrouter.ai/scaledown/toolcall) |

### OpenCode Console

| Modell | Parameter | Kontext | Fähigkeiten | tok/s | Stand | Quelle |
|---|---|---|---|---|---|---|
| **Big Pickle** ⚠2 | k. A. | 200.000 Token | Reasoning, Tools | k. A. | 2026-12-15 | [Katalog](https://opencode.ai/docs/zen/) |
| **DeepSeek V4.1 Flash (Free)** | k. A. | 200.000 Token | Coding, Reasoning, Tools | k. A. | 2026-12-15 | [Katalog](https://opencode.ai/docs/zen/) |
| **Flint 1.1 Free** ⚠2 | 39,8 B (2,5B aktiv) — [Quelle](https://huggingface.co/RecursiveSI/flint-v1.1) | 262.144 Token | Coding, Reasoning, Tools | k. A. | 2026-12-15 | [Katalog](https://opencode.ai/docs/zen/) |
| **Hy4 Flash (Free)** | k. A. | 1.048.576 Token | Reasoning, Tools | k. A. | 2026-12-15 | [Katalog](https://opencode.ai/docs/zen/) |
| **Iceman** ⚠2 | k. A. | 262.144 Token | Reasoning, Tools | k. A. | 2026-12-15 | [Katalog](https://opencode.ai/docs/zen/) |
| **Jev 1.13 (Free)** | k. A. | 64.000 Token | k. A. | k. A. | 2026-12-15 | [Katalog](https://opencode.ai/docs/zen/) |
| **MiMo V2.6 Flash (Free)** | k. A. | 200.000 Token | Coding, Reasoning, Tools | k. A. | 2026-12-15 | [Katalog](https://opencode.ai/docs/zen/) |
| **Muse Ember 1.1 Free** ⚠3 | k. A. | 1.048.576 Token | Coding, Reasoning, Tools, Bildverstehen | k. A. | 2026-12-15 | [Katalog](https://opencode.ai/docs/zen/) |
| **Nemotron 3.5 Lightning (Free)** ⚠3 | 32 B (3B aktiv) — [Quelle](https://huggingface.co/nvidia/NVIDIA-Nemotron-3.5-Lightning-30B-A3B-BF16) | 262.144 Token | Reasoning, Tools | k. A. | 2026-12-15 | [Katalog](https://opencode.ai/docs/zen/) |
| **Nemotron 3.5 Super VL (Free)** ⚠3 | 124 B (12B aktiv) — [Quelle](https://huggingface.co/nvidia/NVIDIA-Nemotron-3.5-Super-VL-120B-A12B-BF16) | 1.048.576 Token | Reasoning, Bildverstehen | k. A. | 2026-12-15 | [Katalog](https://opencode.ai/docs/zen/) |
| **SubQ Savant 1.4 (Free)** ⚠3 | k. A. | 4.194.304 Token | Reasoning | k. A. | 2026-12-15 | [Katalog](https://opencode.ai/docs/zen/) |

### NVIDIA NIM

| Modell | Parameter | Kontext | Fähigkeiten | tok/s | Stand | Quelle |
|---|---|---|---|---|---|---|
| **AI Synthetic Video Detector** ⚠4 | k. A. | k. A. | k. A. | k. A. | 2026-12-15 | [Katalog](https://docs.api.nvidia.com/nim/) |
| **Arctic Embed L** ⚠4 | 334 M — [Quelle](https://huggingface.co/Snowflake/snowflake-arctic-embed-l) | k. A. | Embeddings | k. A. | 2026-12-15 | [Katalog](https://docs.api.nvidia.com/nim/) |
| **Cosmos Reason2 8B** ⚠4 | 8 B (laut Modellname) | k. A. | Reasoning, Bildverstehen | k. A. | 2026-12-15 | [Katalog](https://docs.api.nvidia.com/nim/) |
| **Gemma 3 12B IT** ⚠4 | 12 B — [Quelle](https://huggingface.co/google/gemma-3-12b-it) | k. A. | Bildverstehen | k. A. | 2026-12-15 | [Katalog](https://docs.api.nvidia.com/nim/) |
| **Gemma 3 4B IT** ⚠4 | 4 B — [Quelle](https://huggingface.co/google/gemma-3-4b-it) | k. A. | Bildverstehen | k. A. | 2026-12-15 | [Katalog](https://docs.api.nvidia.com/nim/) |
| **GLiNER2 PII** ⚠4 | k. A. | k. A. | k. A. | k. A. | 2026-12-15 | [Katalog](https://docs.api.nvidia.com/nim/) |
| **GLM 5.3 Flash** ⚠4 | k. A. | k. A. | k. A. | k. A. | 2026-12-15 | [Katalog](https://docs.api.nvidia.com/nim/) |
| **Inkling 2 Mini** ⚠4 | 26,4 B (5,4B aktiv) — [Quelle](https://huggingface.co/thinkingmachines/Inkling-2-Mini) | 1.048.576 Token | Coding, Reasoning, Tools, Bildverstehen | k. A. | 2026-12-15 | [Katalog](https://docs.api.nvidia.com/nim/) |
| **Inkling 2 Small** ⚠4 | 594 B (17B aktiv) — [Quelle](https://huggingface.co/thinkingmachines/Inkling-2-Small) | k. A. | Coding, Tools, Bildverstehen | k. A. | 2026-12-15 | [Katalog](https://docs.api.nvidia.com/nim/) |
| **Ising Calibration 1.5 31B** ⚠4 | 31 B (laut Modellname) | k. A. | k. A. | k. A. | 2026-12-15 | [Katalog](https://docs.api.nvidia.com/nim/) |
| **Kimi K3.1 Pro** ⚠4 | k. A. | k. A. | k. A. | k. A. | 2026-12-15 | [Katalog](https://docs.api.nvidia.com/nim/) |
| **Laguna XS 2.1** ⚠4 | 33 B (3B aktiv) — [Quelle](https://huggingface.co/poolside/Laguna-XS-2.1) | k. A. | Coding, Tools | k. A. | 2026-12-15 | [Katalog](https://docs.api.nvidia.com/nim/) |
| **Llama 3.1 NemoGuard 8B Topic Control** ⚠4 | 8 B (laut Modellname) | k. A. | k. A. | k. A. | 2026-12-15 | [Katalog](https://docs.api.nvidia.com/nim/) |
| **Llama 3.1 Nemotron Safety Guard 8B v3** ⚠4 | 8 B — [Quelle](https://huggingface.co/nvidia/Llama-3.1-Nemotron-Safety-Guard-8B-v3) | k. A. | k. A. | k. A. | 2026-12-15 | [Katalog](https://docs.api.nvidia.com/nim/) |
| **Llama 3.2 NeMo Retriever 1B VLM Embed** ⚠4 | 1 B (laut Modellname) | k. A. | Embeddings, Bildverstehen | k. A. | 2026-12-15 | [Katalog](https://docs.api.nvidia.com/nim/) |
| **Llama 3.2 NV EmbedQA 1B** ⚠4 | 1 B (laut Modellname) | k. A. | Embeddings | k. A. | 2026-12-15 | [Katalog](https://docs.api.nvidia.com/nim/) |
| **MiniMax M3.1 Flash** ⚠4 | 428 B (23B aktiv) — [Quelle](https://huggingface.co/MiniMaxAI/MiniMax-M3.1-Flash) | k. A. | Coding, Tools, Bildverstehen | k. A. | 2026-12-15 | [Katalog](https://docs.api.nvidia.com/nim/) |
| **Mistral Large 4** ⚠4 | k. A. | k. A. | k. A. | k. A. | 2026-12-15 | [Katalog](https://docs.api.nvidia.com/nim/) |
| **Nemotron 3 Nano Omni** ⚠4 | 33 B (3B aktiv) — [Quelle](https://huggingface.co/nvidia/Nemotron-3-Nano-Omni-30B-A3B-Reasoning-BF16) | k. A. | Reasoning, Audio, Bildverstehen | k. A. | 2026-12-15 | [Katalog](https://docs.api.nvidia.com/nim/) |
| **Nemotron 3 Ultra 550B** ⚠4 | 561 B (55B aktiv) — [Quelle](https://huggingface.co/nvidia/NVIDIA-Nemotron-3-Ultra-550B-A55B-BF16) | k. A. | Reasoning | k. A. | 2026-12-15 | [Katalog](https://docs.api.nvidia.com/nim/) |
| **Nemotron 3.5 Bolt E4B** ⚠4 | 8 B (4B aktiv) — [Quelle](https://huggingface.co/nvidia/NVIDIA-Nemotron-3.5-Bolt-E4B-BF16) | k. A. | Reasoning, Tools | k. A. | 2026-12-15 | [Katalog](https://docs.api.nvidia.com/nim/) |
| **Nemotron 3.5 Content Safety** ⚠4 | 4 B — [Quelle](https://huggingface.co/nvidia/Nemotron-3.5-Content-Safety) | k. A. | k. A. | k. A. | 2026-12-15 | [Katalog](https://docs.api.nvidia.com/nim/) |
| **Nemotron 3.5 Embed 1B** ⚠4 | 1 B (laut Modellname) | k. A. | Embeddings | k. A. | 2026-12-15 | [Katalog](https://docs.api.nvidia.com/nim/) |
| **Nemotron 3.5 Embed 8B** ⚠4 | 8 B (laut Modellname) | k. A. | Embeddings | k. A. | 2026-12-15 | [Katalog](https://docs.api.nvidia.com/nim/) |
| **Nemotron 3.5 Lightning 30B A3B** ⚠4 | 32 B (3B aktiv) — [Quelle](https://huggingface.co/nvidia/NVIDIA-Nemotron-3.5-Lightning-30B-A3B-BF16) | k. A. | Reasoning, Tools | k. A. | 2026-12-15 | [Katalog](https://docs.api.nvidia.com/nim/) |
| **Nemotron 3.5 Super VL 120B A12B** ⚠4 | 124 B (12B aktiv) — [Quelle](https://huggingface.co/nvidia/NVIDIA-Nemotron-3.5-Super-VL-120B-A12B-BF16) | k. A. | Reasoning, Bildverstehen | k. A. | 2026-12-15 | [Katalog](https://docs.api.nvidia.com/nim/) |
| **NV EmbedQA** ⚠4 | k. A. | k. A. | Embeddings | k. A. | 2026-12-15 | [Katalog](https://docs.api.nvidia.com/nim/) |
| **NV EmbedQA Mistral 7B v2** ⚠4 | 7 B (laut Modellname) | k. A. | Embeddings | k. A. | 2026-12-15 | [Katalog](https://docs.api.nvidia.com/nim/) |
| **NVCLIP** ⚠4 | k. A. | k. A. | Embeddings, Bildverstehen | k. A. | 2026-12-15 | [Katalog](https://docs.api.nvidia.com/nim/) |
| **PPLX Decider v1.3** ⚠4 | 27 B (laut Modellname) | k. A. | k. A. | k. A. | 2026-12-15 | [Katalog](https://docs.api.nvidia.com/nim/) |
| **Qwen4 35B A3B** ⚠4 | 35 B (3B aktiv) — [Quelle](https://huggingface.co/Qwen/Qwen4-35B-A3B) | 1.048.576 Token | Coding, Reasoning, Tools, Bildverstehen | k. A. | 2026-12-15 | [Katalog](https://docs.api.nvidia.com/nim/) |
| **Riva Translate** ⚠4 | 4 B (laut Modellname) | k. A. | k. A. | k. A. | 2026-12-15 | [Katalog](https://docs.api.nvidia.com/nim/) |
| **StarCoder2 15B** ⚠4 | 16 B — [Quelle](https://huggingface.co/bigcode/starcoder2-15b) | k. A. | Coding | k. A. | 2026-12-15 | [Katalog](https://docs.api.nvidia.com/nim/) |
| **Step 5 Preview** ⚠4 | 600 B (27B aktiv) — [Quelle](https://huggingface.co/stepfun-ai/Step-5-Preview) | k. A. | Coding, Reasoning, Tools, Bildverstehen | k. A. | 2026-12-15 | [Katalog](https://docs.api.nvidia.com/nim/) |

### Groq

| Modell | Parameter | Kontext | Fähigkeiten | tok/s | Stand | Quelle |
|---|---|---|---|---|---|---|
| **GPT-OSS 120B** | 117 B (5,1B aktiv) — [Quelle](https://huggingface.co/openai/gpt-oss-120b) | 131.072 Token | Coding, Reasoning, Tools | bis 500 tok/s — [Quelle](https://console.groq.com/docs/models) | 2026-12-08 | [Katalog](https://console.groq.com/docs/rate-limits) |
| **GPT-OSS 20B** | 21 B (laut Modellname) | 131.072 Token | Coding, Reasoning, Tools | k. A. | 2026-12-08 | [Katalog](https://console.groq.com/docs/rate-limits) |
| **Qwen3.8 27B** | 27 B (laut Modellname) | k. A. | k. A. | k. A. | 2026-12-08 | [Katalog](https://console.groq.com/docs/rate-limits) |
| **Whisper large-v3** | k. A. | k. A. | Spracherkennung | k. A. | 2026-12-08 | [Katalog](https://console.groq.com/docs/rate-limits) |
| **Whisper large-v3-turbo** | k. A. | k. A. | Spracherkennung | k. A. | 2026-12-08 | [Katalog](https://console.groq.com/docs/rate-limits) |

### Google AI Studio (Gemini API)

| Modell | Parameter | Kontext | Fähigkeiten | tok/s | Stand | Quelle |
|---|---|---|---|---|---|---|
| **Gemini 3.5 Flash Lite** ⚠5 | k. A. | k. A. | Bildverstehen | k. A. | 2026-12-08 | [Katalog](https://ai.google.dev/gemini-api/docs/pricing) |
| **Gemini 3.5 Transcribe** ⚠5 | k. A. | k. A. | Spracherkennung | k. A. | 2026-12-08 | [Katalog](https://ai.google.dev/gemini-api/docs/pricing) |
| **Gemini 3.8 Flash** ⚠5 | k. A. | k. A. | Bildverstehen | k. A. | 2026-12-08 | [Katalog](https://ai.google.dev/gemini-api/docs/pricing) |
| **Gemini 3.8 Flash TTS** ⚠5 | k. A. | k. A. | Sprachausgabe | k. A. | 2026-12-08 | [Katalog](https://ai.google.dev/gemini-api/docs/pricing) |
| **Gemini 4 Hydrogen** ⚠5 | k. A. | k. A. | Bildverstehen | k. A. | 2026-12-08 | [Katalog](https://ai.google.dev/gemini-api/docs/pricing) |
| **Gemini 4 Live** ⚠5 | k. A. | k. A. | Audio | k. A. | 2026-12-08 | [Katalog](https://ai.google.dev/gemini-api/docs/pricing) |
| **Gemini Embedding** ⚠5 | k. A. | k. A. | Embeddings | k. A. | 2026-12-08 | [Katalog](https://ai.google.dev/gemini-api/docs/pricing) |

## Modelle nach Fähigkeit

### Coding

| Modell | Anbieter | Parameter | tok/s |
|---|---|---|---|
| **DeepSeek V4.1 Flash (Free)** | OpenCode Console | k. A. | k. A. |
| **Flint 1.1 Free** | OpenCode Console | 39,8 B (2,5B aktiv) — [Quelle](https://huggingface.co/RecursiveSI/flint-v1.1) | k. A. |
| **GLM 5.3** | OpenRouter | 753 B — [Quelle](https://huggingface.co/zai-org/GLM-5.3) | k. A. |
| **GPT-OSS 120B** | Groq | 117 B (5,1B aktiv) — [Quelle](https://huggingface.co/openai/gpt-oss-120b) | bis 500 tok/s — [Quelle](https://console.groq.com/docs/models) |
| **GPT-OSS 20B** | Groq | 21 B (laut Modellname) | k. A. |
| **Inkling 2 Mini** | NVIDIA NIM | 26,4 B (5,4B aktiv) — [Quelle](https://huggingface.co/thinkingmachines/Inkling-2-Mini) | k. A. |
| **Inkling 2 Small** | NVIDIA NIM | 594 B (17B aktiv) — [Quelle](https://huggingface.co/thinkingmachines/Inkling-2-Small) | k. A. |
| **Laguna XS 2.1** | NVIDIA NIM | 33 B (3B aktiv) — [Quelle](https://huggingface.co/poolside/Laguna-XS-2.1) | k. A. |
| **MiMo V2.6 Flash (Free)** | OpenCode Console | k. A. | k. A. |
| **MiniMax M3.1 Flash** | NVIDIA NIM | 428 B (23B aktiv) — [Quelle](https://huggingface.co/MiniMaxAI/MiniMax-M3.1-Flash) | k. A. |
| **Muse Ember 1.1** | OpenRouter | k. A. | k. A. |
| **Muse Ember 1.1 Free** | OpenCode Console | k. A. | k. A. |
| **Qwen4 35B A3B** | NVIDIA NIM | 35 B (3B aktiv) — [Quelle](https://huggingface.co/Qwen/Qwen4-35B-A3B) | k. A. |
| **StarCoder2 15B** | NVIDIA NIM | 16 B — [Quelle](https://huggingface.co/bigcode/starcoder2-15b) | k. A. |
| **Step 5 Preview** | NVIDIA NIM | 600 B (27B aktiv) — [Quelle](https://huggingface.co/stepfun-ai/Step-5-Preview) | k. A. |

### Reasoning

| Modell | Anbieter | Parameter | tok/s |
|---|---|---|---|
| **Big Pickle** | OpenCode Console | k. A. | k. A. |
| **Cosmos Reason2 8B** | NVIDIA NIM | 8 B (laut Modellname) | k. A. |
| **DeepSeek V4.1 Flash (Free)** | OpenCode Console | k. A. | k. A. |
| **Flint 1.1 Free** | OpenCode Console | 39,8 B (2,5B aktiv) — [Quelle](https://huggingface.co/RecursiveSI/flint-v1.1) | k. A. |
| **GLM 5.3** | OpenRouter | 753 B — [Quelle](https://huggingface.co/zai-org/GLM-5.3) | k. A. |
| **GPT-OSS 120B** | Groq | 117 B (5,1B aktiv) — [Quelle](https://huggingface.co/openai/gpt-oss-120b) | bis 500 tok/s — [Quelle](https://console.groq.com/docs/models) |
| **GPT-OSS 20B** | Groq | 21 B (laut Modellname) | k. A. |
| **Hy4 Flash (Free)** | OpenCode Console | k. A. | k. A. |
| **Iceman** | OpenCode Console | k. A. | k. A. |
| **Inkling 2 Mini** | NVIDIA NIM | 26,4 B (5,4B aktiv) — [Quelle](https://huggingface.co/thinkingmachines/Inkling-2-Mini) | k. A. |
| **MiMo V2.6 Flash (Free)** | OpenCode Console | k. A. | k. A. |
| **Muse Ember 1.1** | OpenRouter | k. A. | k. A. |
| **Muse Ember 1.1 Free** | OpenCode Console | k. A. | k. A. |
| **Nemotron 3 Nano Omni** | OpenRouter | 33 B (3B aktiv) — [Quelle](https://huggingface.co/nvidia/Nemotron-3-Nano-Omni-30B-A3B-Reasoning-BF16) | k. A. |
| **Nemotron 3 Nano Omni** | NVIDIA NIM | 33 B (3B aktiv) — [Quelle](https://huggingface.co/nvidia/Nemotron-3-Nano-Omni-30B-A3B-Reasoning-BF16) | k. A. |
| **Nemotron 3 Ultra 550B** | OpenRouter | 561 B (55B aktiv) — [Quelle](https://huggingface.co/nvidia/NVIDIA-Nemotron-3-Ultra-550B-A55B-BF16) | k. A. |
| **Nemotron 3 Ultra 550B** | NVIDIA NIM | 561 B (55B aktiv) — [Quelle](https://huggingface.co/nvidia/NVIDIA-Nemotron-3-Ultra-550B-A55B-BF16) | k. A. |
| **Nemotron 3.5 Bolt E4B** | NVIDIA NIM | 8 B (4B aktiv) — [Quelle](https://huggingface.co/nvidia/NVIDIA-Nemotron-3.5-Bolt-E4B-BF16) | k. A. |
| **Nemotron 3.5 Lightning** | OpenRouter | 32 B (3B aktiv) — [Quelle](https://huggingface.co/nvidia/NVIDIA-Nemotron-3.5-Lightning-30B-A3B-BF16) | k. A. |
| **Nemotron 3.5 Lightning (Free)** | OpenCode Console | 32 B (3B aktiv) — [Quelle](https://huggingface.co/nvidia/NVIDIA-Nemotron-3.5-Lightning-30B-A3B-BF16) | k. A. |
| **Nemotron 3.5 Lightning 30B A3B** | NVIDIA NIM | 32 B (3B aktiv) — [Quelle](https://huggingface.co/nvidia/NVIDIA-Nemotron-3.5-Lightning-30B-A3B-BF16) | k. A. |
| **Nemotron 3.5 Super VL** | OpenRouter | 124 B (12B aktiv) — [Quelle](https://huggingface.co/nvidia/NVIDIA-Nemotron-3.5-Super-VL-120B-A12B-BF16) | k. A. |
| **Nemotron 3.5 Super VL (Free)** | OpenCode Console | 124 B (12B aktiv) — [Quelle](https://huggingface.co/nvidia/NVIDIA-Nemotron-3.5-Super-VL-120B-A12B-BF16) | k. A. |
| **Nemotron 3.5 Super VL 120B A12B** | NVIDIA NIM | 124 B (12B aktiv) — [Quelle](https://huggingface.co/nvidia/NVIDIA-Nemotron-3.5-Super-VL-120B-A12B-BF16) | k. A. |
| **Qwen4 35B A3B** | NVIDIA NIM | 35 B (3B aktiv) — [Quelle](https://huggingface.co/Qwen/Qwen4-35B-A3B) | k. A. |
| **Step 5 Preview** | NVIDIA NIM | 600 B (27B aktiv) — [Quelle](https://huggingface.co/stepfun-ai/Step-5-Preview) | k. A. |
| **SubQ Savant 1.4 (Free)** | OpenCode Console | k. A. | k. A. |

### Tools

| Modell | Anbieter | Parameter | tok/s |
|---|---|---|---|
| **Big Pickle** | OpenCode Console | k. A. | k. A. |
| **DeepSeek V4.1 Flash (Free)** | OpenCode Console | k. A. | k. A. |
| **Flint 1.1 Free** | OpenCode Console | 39,8 B (2,5B aktiv) — [Quelle](https://huggingface.co/RecursiveSI/flint-v1.1) | k. A. |
| **GLM 5.3** | OpenRouter | 753 B — [Quelle](https://huggingface.co/zai-org/GLM-5.3) | k. A. |
| **GPT-OSS 120B** | Groq | 117 B (5,1B aktiv) — [Quelle](https://huggingface.co/openai/gpt-oss-120b) | bis 500 tok/s — [Quelle](https://console.groq.com/docs/models) |
| **GPT-OSS 20B** | Groq | 21 B (laut Modellname) | k. A. |
| **Hy4 Flash (Free)** | OpenCode Console | k. A. | k. A. |
| **Iceman** | OpenCode Console | k. A. | k. A. |
| **Inkling 2 Mini** | NVIDIA NIM | 26,4 B (5,4B aktiv) — [Quelle](https://huggingface.co/thinkingmachines/Inkling-2-Mini) | k. A. |
| **Inkling 2 Small** | NVIDIA NIM | 594 B (17B aktiv) — [Quelle](https://huggingface.co/thinkingmachines/Inkling-2-Small) | k. A. |
| **Laguna XS 2.1** | NVIDIA NIM | 33 B (3B aktiv) — [Quelle](https://huggingface.co/poolside/Laguna-XS-2.1) | k. A. |
| **MiMo V2.6 Flash (Free)** | OpenCode Console | k. A. | k. A. |
| **MiniMax M3.1 Flash** | NVIDIA NIM | 428 B (23B aktiv) — [Quelle](https://huggingface.co/MiniMaxAI/MiniMax-M3.1-Flash) | k. A. |
| **Muse Ember 1.1** | OpenRouter | k. A. | k. A. |
| **Muse Ember 1.1 Free** | OpenCode Console | k. A. | k. A. |
| **Nemotron 3.5 Bolt E4B** | NVIDIA NIM | 8 B (4B aktiv) — [Quelle](https://huggingface.co/nvidia/NVIDIA-Nemotron-3.5-Bolt-E4B-BF16) | k. A. |
| **Nemotron 3.5 Lightning** | OpenRouter | 32 B (3B aktiv) — [Quelle](https://huggingface.co/nvidia/NVIDIA-Nemotron-3.5-Lightning-30B-A3B-BF16) | k. A. |
| **Nemotron 3.5 Lightning (Free)** | OpenCode Console | 32 B (3B aktiv) — [Quelle](https://huggingface.co/nvidia/NVIDIA-Nemotron-3.5-Lightning-30B-A3B-BF16) | k. A. |
| **Nemotron 3.5 Lightning 30B A3B** | NVIDIA NIM | 32 B (3B aktiv) — [Quelle](https://huggingface.co/nvidia/NVIDIA-Nemotron-3.5-Lightning-30B-A3B-BF16) | k. A. |
| **Qwen4 35B A3B** | NVIDIA NIM | 35 B (3B aktiv) — [Quelle](https://huggingface.co/Qwen/Qwen4-35B-A3B) | k. A. |
| **Step 5 Preview** | NVIDIA NIM | 600 B (27B aktiv) — [Quelle](https://huggingface.co/stepfun-ai/Step-5-Preview) | k. A. |
| **ToolCall** | OpenRouter | k. A. | k. A. |

### Bildverstehen

| Modell | Anbieter | Parameter | tok/s |
|---|---|---|---|
| **Cosmos Reason2 8B** | NVIDIA NIM | 8 B (laut Modellname) | k. A. |
| **Gemini 3.5 Flash Lite** | Google AI Studio (Gemini API) | k. A. | k. A. |
| **Gemini 3.8 Flash** | Google AI Studio (Gemini API) | k. A. | k. A. |
| **Gemini 4 Hydrogen** | Google AI Studio (Gemini API) | k. A. | k. A. |
| **Gemma 3 12B IT** | NVIDIA NIM | 12 B — [Quelle](https://huggingface.co/google/gemma-3-12b-it) | k. A. |
| **Gemma 3 4B IT** | NVIDIA NIM | 4 B — [Quelle](https://huggingface.co/google/gemma-3-4b-it) | k. A. |
| **Gemma 4 26B A4B** | OpenRouter | 26 B (4B aktiv) — [Quelle](https://huggingface.co/google/gemma-4-26B-A4B-it) | k. A. |
| **Gemma 4 31B** | OpenRouter | 31 B — [Quelle](https://huggingface.co/google/gemma-4-31B-it) | k. A. |
| **Inkling 2 Mini** | NVIDIA NIM | 26,4 B (5,4B aktiv) — [Quelle](https://huggingface.co/thinkingmachines/Inkling-2-Mini) | k. A. |
| **Inkling 2 Small** | NVIDIA NIM | 594 B (17B aktiv) — [Quelle](https://huggingface.co/thinkingmachines/Inkling-2-Small) | k. A. |
| **Llama 3.2 NeMo Retriever 1B VLM Embed** | NVIDIA NIM | 1 B (laut Modellname) | k. A. |
| **MiniMax M3.1 Flash** | NVIDIA NIM | 428 B (23B aktiv) — [Quelle](https://huggingface.co/MiniMaxAI/MiniMax-M3.1-Flash) | k. A. |
| **Muse Ember 1.1** | OpenRouter | k. A. | k. A. |
| **Muse Ember 1.1 Free** | OpenCode Console | k. A. | k. A. |
| **Nemotron 3 Nano Omni** | OpenRouter | 33 B (3B aktiv) — [Quelle](https://huggingface.co/nvidia/Nemotron-3-Nano-Omni-30B-A3B-Reasoning-BF16) | k. A. |
| **Nemotron 3 Nano Omni** | NVIDIA NIM | 33 B (3B aktiv) — [Quelle](https://huggingface.co/nvidia/Nemotron-3-Nano-Omni-30B-A3B-Reasoning-BF16) | k. A. |
| **Nemotron 3.5 Super VL** | OpenRouter | 124 B (12B aktiv) — [Quelle](https://huggingface.co/nvidia/NVIDIA-Nemotron-3.5-Super-VL-120B-A12B-BF16) | k. A. |
| **Nemotron 3.5 Super VL (Free)** | OpenCode Console | 124 B (12B aktiv) — [Quelle](https://huggingface.co/nvidia/NVIDIA-Nemotron-3.5-Super-VL-120B-A12B-BF16) | k. A. |
| **Nemotron 3.5 Super VL 120B A12B** | NVIDIA NIM | 124 B (12B aktiv) — [Quelle](https://huggingface.co/nvidia/NVIDIA-Nemotron-3.5-Super-VL-120B-A12B-BF16) | k. A. |
| **NVCLIP** | NVIDIA NIM | k. A. | k. A. |
| **Qwen4 35B A3B** | NVIDIA NIM | 35 B (3B aktiv) — [Quelle](https://huggingface.co/Qwen/Qwen4-35B-A3B) | k. A. |
| **Step 5 Preview** | NVIDIA NIM | 600 B (27B aktiv) — [Quelle](https://huggingface.co/stepfun-ai/Step-5-Preview) | k. A. |

### Audio

| Modell | Anbieter | Parameter | tok/s |
|---|---|---|---|
| **Gemini 4 Live** | Google AI Studio (Gemini API) | k. A. | k. A. |
| **Lyria 3 Clip (Preview)** (Vorschau) | OpenRouter | k. A. | k. A. |
| **Lyria 3 Pro (Preview)** (Vorschau) | OpenRouter | k. A. | k. A. |
| **Muse Ember 1.1** | OpenRouter | k. A. | k. A. |
| **Nemotron 3 Nano Omni** | OpenRouter | 33 B (3B aktiv) — [Quelle](https://huggingface.co/nvidia/Nemotron-3-Nano-Omni-30B-A3B-Reasoning-BF16) | k. A. |
| **Nemotron 3 Nano Omni** | NVIDIA NIM | 33 B (3B aktiv) — [Quelle](https://huggingface.co/nvidia/Nemotron-3-Nano-Omni-30B-A3B-Reasoning-BF16) | k. A. |

### Spracherkennung

| Modell | Anbieter | Parameter | tok/s |
|---|---|---|---|
| **Gemini 3.5 Transcribe** | Google AI Studio (Gemini API) | k. A. | k. A. |
| **Whisper large-v3** | Groq | k. A. | k. A. |
| **Whisper large-v3-turbo** | Groq | k. A. | k. A. |

### Sprachausgabe

| Modell | Anbieter | Parameter | tok/s |
|---|---|---|---|
| **Gemini 3.8 Flash TTS** | Google AI Studio (Gemini API) | k. A. | k. A. |

### Embeddings

| Modell | Anbieter | Parameter | tok/s |
|---|---|---|---|
| **Arctic Embed L** | NVIDIA NIM | 334 M — [Quelle](https://huggingface.co/Snowflake/snowflake-arctic-embed-l) | k. A. |
| **Gemini Embedding** | Google AI Studio (Gemini API) | k. A. | k. A. |
| **Llama 3.2 NeMo Retriever 1B VLM Embed** | NVIDIA NIM | 1 B (laut Modellname) | k. A. |
| **Llama 3.2 NV EmbedQA 1B** | NVIDIA NIM | 1 B (laut Modellname) | k. A. |
| **Nemotron 3.5 Embed 1B** | NVIDIA NIM | 1 B (laut Modellname) | k. A. |
| **Nemotron 3.5 Embed 8B** | NVIDIA NIM | 8 B (laut Modellname) | k. A. |
| **NV EmbedQA** | NVIDIA NIM | k. A. | k. A. |
| **NV EmbedQA Mistral 7B v2** | NVIDIA NIM | 7 B (laut Modellname) | k. A. |
| **NVCLIP** | NVIDIA NIM | k. A. | k. A. |

## Steckbriefe

### Big Pickle — OpenCode Console

- **Firma:** unbekannt (Stealth-Lab)
- **Fähigkeiten:** Reasoning, Tools
- **Besonderheit:** Während der Gratis-Phase dürfen die Prompts laut OpenCode zum Modelltraining genutzt werden.
- **Zugang:** nur im OpenCode-Client — je Modell unterschiedlich ([Anbieter-Quelle](https://opencode.ai/docs/zen/))

### Cosmos Reason2 8B — NVIDIA NIM

- **Firma:** NVIDIA
- **Parameter:** 8 B (laut Modellname)
- **Fähigkeiten:** Reasoning, Bildverstehen
- **Zugang:** OpenAI-kompatible API — Trial-Tier für alle Modelle ohne Kreditkarte; Credit-Höhe nicht offiziell publiziert ([Anbieter-Quelle](https://docs.api.nvidia.com/nim/))

### DeepSeek V4.1 Flash (Free) — OpenCode Console

- **Firma:** DeepSeek
- **Fähigkeiten:** Coding, Reasoning, Tools
- **Besonderheit:** Befristetes Gratis-Angebot; Anbieter folgt einer Zero-Retention-Policy.
- **Zugang:** nur im OpenCode-Client — je Modell unterschiedlich ([Anbieter-Quelle](https://opencode.ai/docs/zen/))

### Flint 1.1 Free — OpenCode Console

- **Firma:** Recursive
- **Parameter:** 39,8 B (2,5B aktiv) — [Quelle](https://huggingface.co/RecursiveSI/flint-v1.1)
- **Fähigkeiten:** Coding, Reasoning, Tools
- **Benchmark:** Hersteller-Benchmarks (Recursive): SWE-bench Verified 76,6 %; Terminal-Bench 2.1 64,5 %; SWE-bench Pro v2 91,5 %. — [Quelle](https://huggingface.co/RecursiveSI/flint-v1.1)
- **Besonderheit:** Während der Gratis-Phase dürfen die Prompts zum Training genutzt werden; 30 Tage Speicherung.
- **Zugang:** nur im OpenCode-Client — je Modell unterschiedlich ([Anbieter-Quelle](https://opencode.ai/docs/zen/))

### Flint v1.1 — OpenRouter

- **Firma:** Recursive
- **Parameter:** 40 B — [Quelle](https://huggingface.co/RecursiveSI/flint-v1.1)
- **Zugang:** OpenAI-kompatible API — 20 Anfragen/Minute; 50 Anfragen/Tag unter 10 gekauften Credits, sonst 1000/Tag ([Anbieter-Quelle](https://openrouter.ai/docs/api-reference/limits))

### Gemma 3 12B IT — NVIDIA NIM

- **Firma:** Google
- **Parameter:** 12 B — [Quelle](https://huggingface.co/google/gemma-3-12b-it)
- **Fähigkeiten:** Bildverstehen
- **Zugang:** OpenAI-kompatible API — Trial-Tier für alle Modelle ohne Kreditkarte; Credit-Höhe nicht offiziell publiziert ([Anbieter-Quelle](https://docs.api.nvidia.com/nim/))

### Gemma 3 4B IT — NVIDIA NIM

- **Firma:** Google
- **Parameter:** 4 B — [Quelle](https://huggingface.co/google/gemma-3-4b-it)
- **Fähigkeiten:** Bildverstehen
- **Zugang:** OpenAI-kompatible API — Trial-Tier für alle Modelle ohne Kreditkarte; Credit-Höhe nicht offiziell publiziert ([Anbieter-Quelle](https://docs.api.nvidia.com/nim/))

### Gemma 4 26B A4B — OpenRouter

- **Firma:** Google
- **Parameter:** 26 B (4B aktiv) — [Quelle](https://huggingface.co/google/gemma-4-26B-A4B-it)
- **Fähigkeiten:** Bildverstehen
- **Zugang:** OpenAI-kompatible API — 20 Anfragen/Minute; 50 Anfragen/Tag unter 10 gekauften Credits, sonst 1000/Tag ([Anbieter-Quelle](https://openrouter.ai/docs/api-reference/limits))

### Gemma 4 31B — OpenRouter

- **Firma:** Google
- **Parameter:** 31 B — [Quelle](https://huggingface.co/google/gemma-4-31B-it)
- **Fähigkeiten:** Bildverstehen
- **Zugang:** OpenAI-kompatible API — 20 Anfragen/Minute; 50 Anfragen/Tag unter 10 gekauften Credits, sonst 1000/Tag ([Anbieter-Quelle](https://openrouter.ai/docs/api-reference/limits))

### GLM 5.3 — OpenRouter

- **Firma:** Z.ai
- **Parameter:** 753 B — [Quelle](https://huggingface.co/zai-org/GLM-5.3)
- **Fähigkeiten:** Coding, Reasoning, Tools
- **Benchmark:** Hersteller-Benchmarks (Z.ai): Terminal Bench 2.1 88,2; Terminal Bench 3.0 28,3; DeepSWE v1.1 66,9. — [Quelle](https://huggingface.co/zai-org/GLM-5.3)
- **Besonderheit:** Offen gewichtet; über OpenRouter als Gratis-Variante nutzbar.
- **Zugang:** OpenAI-kompatible API — 20 Anfragen/Minute; 50 Anfragen/Tag unter 10 gekauften Credits, sonst 1000/Tag ([Anbieter-Quelle](https://openrouter.ai/docs/api-reference/limits))

### GLM 5.3 Flash — NVIDIA NIM

- **Firma:** Z.ai
- **Zugang:** OpenAI-kompatible API — Trial-Tier für alle Modelle ohne Kreditkarte; Credit-Höhe nicht offiziell publiziert ([Anbieter-Quelle](https://docs.api.nvidia.com/nim/))

### Hy4 Flash (Free) — OpenCode Console

- **Firma:** Tencent
- **Fähigkeiten:** Reasoning, Tools
- **Besonderheit:** Befristetes Gratis-Angebot; Zero-Retention laut OpenCode.
- **Zugang:** nur im OpenCode-Client — je Modell unterschiedlich ([Anbieter-Quelle](https://opencode.ai/docs/zen/))

### Iceman — OpenCode Console

- **Firma:** unbekannt (Stealth-Lab)
- **Fähigkeiten:** Reasoning, Tools
- **Besonderheit:** Während der Gratis-Phase dürfen die Prompts zum Training genutzt werden.
- **Zugang:** nur im OpenCode-Client — je Modell unterschiedlich ([Anbieter-Quelle](https://opencode.ai/docs/zen/))

### Inkling 2 Mini — NVIDIA NIM

- **Firma:** Thinking Machines Lab
- **Parameter:** 26,4 B (5,4B aktiv) — [Quelle](https://huggingface.co/thinkingmachines/Inkling-2-Mini)
- **Fähigkeiten:** Coding, Reasoning, Tools, Bildverstehen
- **Benchmark:** Hersteller-Benchmarks (Thinking Machines): SWE-bench Pro v2 (Hard) 77,9 %; DeepSWE v1.1 48,2 %; Terminal Bench v4.0 5,6 %. — [Quelle](https://huggingface.co/thinkingmachines/Inkling-2-Mini)
- **Besonderheit:** Offene Gewichte (Apache 2.0), rund 20 GB Checkpoint; der Hersteller warnt vor langen Reasoning-Schleifen und unzuverlässiger Tool-Nutzung.
- **Zugang:** OpenAI-kompatible API — Trial-Tier für alle Modelle ohne Kreditkarte; Credit-Höhe nicht offiziell publiziert ([Anbieter-Quelle](https://docs.api.nvidia.com/nim/))

### Inkling 2 Small — NVIDIA NIM

- **Firma:** Thinking Machines Lab
- **Parameter:** 594 B (17B aktiv) — [Quelle](https://huggingface.co/thinkingmachines/Inkling-2-Small)
- **Fähigkeiten:** Coding, Tools, Bildverstehen
- **Zugang:** OpenAI-kompatible API — Trial-Tier für alle Modelle ohne Kreditkarte; Credit-Höhe nicht offiziell publiziert ([Anbieter-Quelle](https://docs.api.nvidia.com/nim/))

### Jev 1.13 (Free) — OpenCode Console

- **Firma:** TypeSafe AI
- **Besonderheit:** Befristetes Gratis-Angebot; eigener System-One-Endpoint.
- **Zugang:** nur im OpenCode-Client — je Modell unterschiedlich ([Anbieter-Quelle](https://opencode.ai/docs/zen/))

### Kimi K3.1 Pro — NVIDIA NIM

- **Firma:** Moonshot AI
- **Zugang:** OpenAI-kompatible API — Trial-Tier für alle Modelle ohne Kreditkarte; Credit-Höhe nicht offiziell publiziert ([Anbieter-Quelle](https://docs.api.nvidia.com/nim/))

### Laguna XS 2.1 — NVIDIA NIM

- **Firma:** Poolside
- **Parameter:** 33 B (3B aktiv) — [Quelle](https://huggingface.co/poolside/Laguna-XS-2.1)
- **Fähigkeiten:** Coding, Tools
- **Zugang:** OpenAI-kompatible API — Trial-Tier für alle Modelle ohne Kreditkarte; Credit-Höhe nicht offiziell publiziert ([Anbieter-Quelle](https://docs.api.nvidia.com/nim/))

### LFM 3 1.7B — OpenRouter

- **Firma:** Liquid AI
- **Parameter:** 2 B — [Quelle](https://huggingface.co/LiquidAI/LFM3-1.7B)
- **Zugang:** OpenAI-kompatible API — 20 Anfragen/Minute; 50 Anfragen/Tag unter 10 gekauften Credits, sonst 1000/Tag ([Anbieter-Quelle](https://openrouter.ai/docs/api-reference/limits))

### Llama 3.1 Nemotron Safety Guard 8B v3 — NVIDIA NIM

- **Firma:** NVIDIA
- **Parameter:** 8 B — [Quelle](https://huggingface.co/nvidia/Llama-3.1-Nemotron-Safety-Guard-8B-v3)
- **Zugang:** OpenAI-kompatible API — Trial-Tier für alle Modelle ohne Kreditkarte; Credit-Höhe nicht offiziell publiziert ([Anbieter-Quelle](https://docs.api.nvidia.com/nim/))

### Lyria 3 Clip (Preview) — OpenRouter

- **Firma:** Google
- **Fähigkeiten:** Audio
- **Besonderheit:** Preview ohne dokumentiertes Ablaufdatum.
- **Zugang:** OpenAI-kompatible API — 20 Anfragen/Minute; 50 Anfragen/Tag unter 10 gekauften Credits, sonst 1000/Tag ([Anbieter-Quelle](https://openrouter.ai/docs/api-reference/limits))

### Lyria 3 Pro (Preview) — OpenRouter

- **Firma:** Google
- **Fähigkeiten:** Audio
- **Besonderheit:** Preview ohne dokumentiertes Ablaufdatum.
- **Zugang:** OpenAI-kompatible API — 20 Anfragen/Minute; 50 Anfragen/Tag unter 10 gekauften Credits, sonst 1000/Tag ([Anbieter-Quelle](https://openrouter.ai/docs/api-reference/limits))

### MiMo V2.6 Flash (Free) — OpenCode Console

- **Firma:** unbekannt
- **Fähigkeiten:** Coding, Reasoning, Tools
- **Besonderheit:** Befristetes Gratis-Angebot zum Feedback sammeln.
- **Zugang:** nur im OpenCode-Client — je Modell unterschiedlich ([Anbieter-Quelle](https://opencode.ai/docs/zen/))

### MiniMax M3.1 Flash — NVIDIA NIM

- **Firma:** MiniMax
- **Parameter:** 428 B (23B aktiv) — [Quelle](https://huggingface.co/MiniMaxAI/MiniMax-M3.1-Flash)
- **Fähigkeiten:** Coding, Tools, Bildverstehen
- **Zugang:** OpenAI-kompatible API — Trial-Tier für alle Modelle ohne Kreditkarte; Credit-Höhe nicht offiziell publiziert ([Anbieter-Quelle](https://docs.api.nvidia.com/nim/))

### Mistral Large 4 — NVIDIA NIM

- **Firma:** Mistral AI (EU/FR)
- **Zugang:** OpenAI-kompatible API — Trial-Tier für alle Modelle ohne Kreditkarte; Credit-Höhe nicht offiziell publiziert ([Anbieter-Quelle](https://docs.api.nvidia.com/nim/))

### Muse Ember 1.1 — OpenRouter

- **Firma:** Meta
- **Fähigkeiten:** Coding, Reasoning, Tools, Bildverstehen, Audio
- **Besonderheit:** Gratis-Variante über OpenRouter; Parameterzahl nicht veröffentlicht, keine offenen Gewichte.
- **Zugang:** OpenAI-kompatible API — 20 Anfragen/Minute; 50 Anfragen/Tag unter 10 gekauften Credits, sonst 1000/Tag ([Anbieter-Quelle](https://openrouter.ai/docs/api-reference/limits))

### Muse Ember 1.1 Free — OpenCode Console

- **Firma:** Meta
- **Fähigkeiten:** Coding, Reasoning, Tools, Bildverstehen
- **Besonderheit:** Befristetes Gratis-Angebot; nur in bestimmten Regionen und mit eigenem Tageslimit. Laut OpenCode kein Training, aber 30 Tage Speicherung.
- **Zugang:** nur im OpenCode-Client — je Modell unterschiedlich ([Anbieter-Quelle](https://opencode.ai/docs/zen/))

### Nemotron 3 Nano Omni — OpenRouter

- **Firma:** NVIDIA
- **Parameter:** 33 B (3B aktiv) — [Quelle](https://huggingface.co/nvidia/Nemotron-3-Nano-Omni-30B-A3B-Reasoning-BF16)
- **Fähigkeiten:** Reasoning, Audio, Bildverstehen
- **Zugang:** OpenAI-kompatible API — 20 Anfragen/Minute; 50 Anfragen/Tag unter 10 gekauften Credits, sonst 1000/Tag ([Anbieter-Quelle](https://openrouter.ai/docs/api-reference/limits))

### Nemotron 3 Nano Omni — NVIDIA NIM

- **Firma:** NVIDIA
- **Parameter:** 33 B (3B aktiv) — [Quelle](https://huggingface.co/nvidia/Nemotron-3-Nano-Omni-30B-A3B-Reasoning-BF16)
- **Fähigkeiten:** Reasoning, Audio, Bildverstehen
- **Zugang:** OpenAI-kompatible API — Trial-Tier für alle Modelle ohne Kreditkarte; Credit-Höhe nicht offiziell publiziert ([Anbieter-Quelle](https://docs.api.nvidia.com/nim/))

### Nemotron 3 Ultra 550B — OpenRouter

- **Firma:** NVIDIA
- **Parameter:** 561 B (55B aktiv) — [Quelle](https://huggingface.co/nvidia/NVIDIA-Nemotron-3-Ultra-550B-A55B-BF16)
- **Fähigkeiten:** Reasoning
- **Besonderheit:** Offen gewichtet; über OpenRouter als Gratis-Variante nutzbar.
- **Zugang:** OpenAI-kompatible API — 20 Anfragen/Minute; 50 Anfragen/Tag unter 10 gekauften Credits, sonst 1000/Tag ([Anbieter-Quelle](https://openrouter.ai/docs/api-reference/limits))

### Nemotron 3 Ultra 550B — NVIDIA NIM

- **Firma:** NVIDIA
- **Parameter:** 561 B (55B aktiv) — [Quelle](https://huggingface.co/nvidia/NVIDIA-Nemotron-3-Ultra-550B-A55B-BF16)
- **Fähigkeiten:** Reasoning
- **Zugang:** OpenAI-kompatible API — Trial-Tier für alle Modelle ohne Kreditkarte; Credit-Höhe nicht offiziell publiziert ([Anbieter-Quelle](https://docs.api.nvidia.com/nim/))

### Nemotron 3.5 Bolt E4B — NVIDIA NIM

- **Firma:** NVIDIA
- **Parameter:** 8 B (4B aktiv) — [Quelle](https://huggingface.co/nvidia/NVIDIA-Nemotron-3.5-Bolt-E4B-BF16)
- **Fähigkeiten:** Reasoning, Tools
- **Zugang:** OpenAI-kompatible API — Trial-Tier für alle Modelle ohne Kreditkarte; Credit-Höhe nicht offiziell publiziert ([Anbieter-Quelle](https://docs.api.nvidia.com/nim/))

### Nemotron 3.5 Content Safety — NVIDIA NIM

- **Firma:** NVIDIA
- **Parameter:** 4 B — [Quelle](https://huggingface.co/nvidia/Nemotron-3.5-Content-Safety)
- **Zugang:** OpenAI-kompatible API — Trial-Tier für alle Modelle ohne Kreditkarte; Credit-Höhe nicht offiziell publiziert ([Anbieter-Quelle](https://docs.api.nvidia.com/nim/))

### Nemotron 3.5 Lightning — OpenRouter

- **Firma:** NVIDIA
- **Parameter:** 32 B (3B aktiv) — [Quelle](https://huggingface.co/nvidia/NVIDIA-Nemotron-3.5-Lightning-30B-A3B-BF16)
- **Fähigkeiten:** Reasoning, Tools
- **Zugang:** OpenAI-kompatible API — 20 Anfragen/Minute; 50 Anfragen/Tag unter 10 gekauften Credits, sonst 1000/Tag ([Anbieter-Quelle](https://openrouter.ai/docs/api-reference/limits))

### Nemotron 3.5 Lightning (Free) — OpenCode Console

- **Firma:** NVIDIA
- **Parameter:** 32 B (3B aktiv) — [Quelle](https://huggingface.co/nvidia/NVIDIA-Nemotron-3.5-Lightning-30B-A3B-BF16)
- **Fähigkeiten:** Reasoning, Tools
- **Besonderheit:** NVIDIA-Trial-Bedingungen: Nutzung wird protokolliert, keine personenbezogenen Daten.
- **Zugang:** nur im OpenCode-Client — je Modell unterschiedlich ([Anbieter-Quelle](https://opencode.ai/docs/zen/))

### Nemotron 3.5 Super VL — OpenRouter

- **Firma:** NVIDIA
- **Parameter:** 124 B (12B aktiv) — [Quelle](https://huggingface.co/nvidia/NVIDIA-Nemotron-3.5-Super-VL-120B-A12B-BF16)
- **Fähigkeiten:** Reasoning, Bildverstehen
- **Zugang:** OpenAI-kompatible API — 20 Anfragen/Minute; 50 Anfragen/Tag unter 10 gekauften Credits, sonst 1000/Tag ([Anbieter-Quelle](https://openrouter.ai/docs/api-reference/limits))

### Nemotron 3.5 Super VL (Free) — OpenCode Console

- **Firma:** NVIDIA
- **Parameter:** 124 B (12B aktiv) — [Quelle](https://huggingface.co/nvidia/NVIDIA-Nemotron-3.5-Super-VL-120B-A12B-BF16)
- **Fähigkeiten:** Reasoning, Bildverstehen
- **Besonderheit:** NVIDIA-Trial-Bedingungen: Nutzung wird protokolliert.
- **Zugang:** nur im OpenCode-Client — je Modell unterschiedlich ([Anbieter-Quelle](https://opencode.ai/docs/zen/))

### NV EmbedQA — NVIDIA NIM

- **Firma:** NVIDIA
- **Fähigkeiten:** Embeddings
- **Zugang:** OpenAI-kompatible API — Trial-Tier für alle Modelle ohne Kreditkarte; Credit-Höhe nicht offiziell publiziert ([Anbieter-Quelle](https://docs.api.nvidia.com/nim/))

### PPLX Decider v1.3 — NVIDIA NIM

- **Firma:** Perplexity
- **Parameter:** 27 B (laut Modellname)
- **Zugang:** OpenAI-kompatible API — Trial-Tier für alle Modelle ohne Kreditkarte; Credit-Höhe nicht offiziell publiziert ([Anbieter-Quelle](https://docs.api.nvidia.com/nim/))

### Qwen4 35B A3B — NVIDIA NIM

- **Firma:** Alibaba (Qwen)
- **Parameter:** 35 B (3B aktiv) — [Quelle](https://huggingface.co/Qwen/Qwen4-35B-A3B)
- **Fähigkeiten:** Coding, Reasoning, Tools, Bildverstehen
- **Besonderheit:** Offene Gewichte (Apache 2.0); die NVIDIA-Schnittstelle nennt strukturierte Ausgaben, Denkmodus und Tool-Nutzung.
- **Zugang:** OpenAI-kompatible API — Trial-Tier für alle Modelle ohne Kreditkarte; Credit-Höhe nicht offiziell publiziert ([Anbieter-Quelle](https://docs.api.nvidia.com/nim/))

## Was Nutzer berichten

Kurzfassung aus Foren und Issue-Trackern, immer mit Link. „belegt“ heißt mit nachvollziehbarem Aufbau, „Bericht“ ist eine einzelne Erfahrung.

### OpenRouter

-  **Problem:** In einem Produktionstest antworteten beide OpenRouter-Gratisvarianten von Gemma 4 (31B und 26B A4B) mit HTTP 429; der geplante Ausweichpfad fiel damit komplett aus. — 2026-11-26, [Quelle](https://github.com/OverlorDDD/jyotish-studio/issues/223) (hoch)
-  Ein Nutzer lässt drei Agenten parallel laufen (Grok, OpenRouter-Gratismodelle, Z.AI) und rechnet bei den Gratis-Modellen selbst mit schwachen Ergebnissen. — 2026-11-22, [Quelle](https://news.ycombinator.com/item?id=50605496) (niedrig)
-  Auf OpenRouter laufen die Gratis-Anfragen dieses Nutzers überwiegend auf Nemotron-Modellen: brauchbare Verfügbarkeit, deutlich weniger Ratenlimits als bei den Gemma-Gratisvarianten. — 2026-11-05, [Quelle](https://news.ycombinator.com/item?id=50374270) (mittel)
-  Gratis-Modelle von OpenRouter dienen hier nur als Lückenfüller für kleine Nebenaufgaben; die Hauptarbeit läuft auf bezahlten und lokalen Modellen. — 2026-11-05, [Quelle](https://news.ycombinator.com/item?id=50376410) (mittel)
-  Nutzer nutzt inzwischen nur noch Gratis-Modelle: OpenCode und OpenRouter bieten zeitweise freie Modelle an. — 2026-10-24, [Quelle](https://news.ycombinator.com/item?id=50220620) (mittel)

### NVIDIA NIM

-  **Problem:** Bei NVIDIA NIM scheitert deepseek-v4.1-flash mit HTTP 400, wenn der Client den Parameter enable_thinking mitschickt; andere NIM-Modelle wie Step 5 Preview und GLM 5.3 Flash laufen mit derselben Einstellung. — 2026-11-11, [Quelle](https://github.com/yetone/magpie/issues/6132) (mittel)
-  Nutzer-Konfiguration für freie Nutzung: NVIDIA NIM, OpenCode Zen (jetzt Console) und Google Free Models, daneben lokal ein kleines quantisiertes Modell. — 2026-11-05, [Quelle](https://news.ycombinator.com/item?id=50376145) (mittel)

### OpenCode Console

-  **Problem:** Ein automatisierter Health-Check meldet flint-40b-free mit HTTP 400 als nicht mehr verfügbar; sieben weitere OpenCode-Free-Modelle antworten mit 429 und dem Hinweis auf das Tageslimit. — 2026-12-15, [Quelle](https://github.com/pdsk96/freeflowpack/issues/3) (mittel)
-  **Problem:** Die Go-Models-API von OpenCode meldet für Muse Ember 1.1 Free seit 14.12. go.training: true und go.zdr: false, während die Privacy-Doku weiterhin sagt, die Daten würden nicht zum Training genutzt und nur 30 Tage aufbewahrt. — 2026-12-14, [Quelle](https://github.com/anomalyco/opencode/issues/70857) (hoch)
-  Ein Nutzer berichtet, dass OpenCode-Free-Modelle in Drittanbieter-Clients mit 429 abbrechen; die Fehlermeldung nennt ein Tageslimit mit Reset um 00:00 UTC und verweist auf den OpenCode-Client. — 2026-12-09, [Quelle](https://github.com/magpie-community/plugins/issues/2233) (hoch)
-  **Problem:** Der models.dev-Registry-Eintrag bestätigt Flint 1.1 Free mit 262.144 Token Kontext und Ausgabe sowie Tool-Nutzung; als bekanntes Problem wird genannt, dass der Reasoning-Text auf Zen im Content statt in reasoning_content ankommt. — 2026-12-08, [Quelle](https://github.com/anomalyco/models.dev/pull/15895) (hoch)
-  In der Diskussion um lokale Modellgeschwindigkeit wird auf die Gratis-Modelle von OpenCode Zen als gratis Anlaufstelle verwiesen. — 2026-10-17, [Quelle](https://news.ycombinator.com/item?id=50132803) (niedrig)

## Was Gratis wirklich kostet

Gratis heißt fast immer: du zahlst nicht mit Geld, sondern mit Grenzen.

- **Rate-Limits.** OpenRouter erlaubt 20 Anfragen pro Minute und 50 pro Tag, wenn du
  unter 10 Credits gekauft hast — mehr gibt es erst mit Guthaben. Groq begrenzt den
  Free Plan je Modell (etwa 30 Anfragen/Minute und 1.000/Tag für `gpt-oss-120b`).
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
  gelistet — dafür siehe [Angebote](angebote.md) (Hardware).

---

1. ⚠ **OpenRouter:** laut Anbieter können Prompts zum Modelltraining verwendet werden — [Quelle](https://openrouter.ai/docs/guides/privacy/provider-logging.md)
2. ⚠ **OpenCode Console:** laut Anbieter können Prompts zum Modelltraining verwendet werden — [Quelle](https://opencode.ai/docs/zen/)
3. ⚠ **OpenCode Console:** laut Anbieter werden Anfragen gespeichert bzw. protokolliert — [Quelle](https://opencode.ai/docs/zen/)
4. ⚠ **NVIDIA NIM:** laut Anbieter werden Anfragen gespeichert bzw. protokolliert — [Quelle](https://assets.ngc.nvidia.com/products/api-catalog/legal/NVIDIA%20API%20Trial%20Terms%20of%20Service.pdf)
5. ⚠ **Google AI Studio (Gemini API):** laut Anbieter können Prompts zum Modelltraining verwendet werden — [Quelle](https://ai.google.dev/gemini-api/docs/pricing)

---

Zurück zur [Startseite](#/) · [Angebote](angebote.md) · [Anleitung Tokens](anleitung/tokens.md) · [Status](status.md)

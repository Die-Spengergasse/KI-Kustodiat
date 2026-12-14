# Angebote

_Aktualisiert: 2026-12-14._

Überblick über Token-Preise, Gratis- und Bildungsangebote sowie Optionen für eigene
Hardware. Nimm die Zahlen als Startpunkt und prüfe sie am Tag der Beschaffung beim
Anbieter nach — alle Angaben sind Momentaufnahmen mit dem jeweiligen Stand. Bei der
Hardware stehen ausschließlich **turnkey**-Systeme: fertig montiert, vom Hersteller/OEM
geliefert, Linux-supportet. DIY-Bausätze (z. B. Framework Desktop), Eigenbau aus
Einzel-GPUs und Gebraucht-Selbstbau sind bewusst **nicht** dabei.

## Token-Preise (API)

Preise je 1 Mio. Token (Input / Output), Standard-Tarif, USD.

| Anbieter | Angebot | Preis | Stand | Quelle |
|---|---|---|---|---|
| OpenAI | GPT-6.3 Astra (Flaggschiff), GPT-6.2 Sol, GPT-6.1 Terra, GPT-6 Luna; daneben die 5.6/5.5/5.4-Generationen | Astra: 8 $ / 40 $ (Cache-Input 0,40 $); Sol: 2 $ / 10 $; Terra: 1 $ / 5 $; Luna: 0,10 $ / 0,50 $. Ab 272 K Prompt-Token gilt der lange Tarif (Astra 16 $ / 60 $, Sol 4 $ / 15 $, Terra 2 $ / 7,50 $, Luna 0,20 $ / 0,75 $), Batch −50 %, Fast Mode 2× Standardpreis, regionale Endpunkte +10 % | 2026-12-14 (Seite ohne Datum) | [Preisseite](https://developers.openai.com/api/docs/pricing) |
| Anthropic | Claude Fable 5.2 (Flaggschiff), Claude Mythos 5.2 (nur für verifizierte Organisationen), Claude Opus 5.5, Claude Sonnet 5.5, Claude Haiku 5.5 | Fable 5.2: 8 $ / 40 $ (Cache-Hit 0,20 $, 5-Min-Cache-Write 10 $, 1-h-Write 16 $); Opus 5.5: 4 $ / 20 $; Sonnet 5.5: 2 $ / 10 $; Haiku 5.5: 0,10 $ / 0,50 $ bis 100 K Prompt-Token, darüber 0,50 $ / 2,50 $. Batch −50 %, Fast Mode Fable 5.2 16 $ / 80 $ | 2026-12-14 (Seite ohne Datum) | [Preisseite](https://platform.claude.com/docs/en/about-claude/pricing) |
| Google | Gemini 4 Carbon (Flaggschiff), Gemini 4 Neon, Gemini 4 Hydrogen, Gemini 3.8 Flash, Gemini 3.6 Flash, Gemini 3.1 Pro Preview; Gemini 4 Argon läuft aus | Carbon: 4 $ / 20 $ (Cache 0,20 $, nur implizites Caching); Neon: 3 $ / 15 $; Hydrogen: 1,50 $ / 7,50 $; 3.8 und 3.6 Flash: 0,75 $ / 3,75 $ bis 31.12.2026, ab 1.1.2027 1,50 $ / 7,50 $. Batch und Flex −50 %, Priority ×1,8 | 2026-12-14 (Stichtage auf der Seite) | [Preisseite](https://ai.google.dev/gemini-api/docs/pricing) |
| Mistral (EU/FR) | Mistral Large 4 (Flaggschiff), Mistral Small 4, Magistral Medium/Small, Ministral 3 (3B/8B/14B); gehostet: DeepSeek V4.1 Flash 1017, GLM 5.3 Flash, GLM 5.3, GLM-5.4 | Large 4: 0,70 $ / 2,10 $ (0,595 € / 1,785 €), Cache-Input 0,07 $; Small 4: 0,15 $ / 0,60 $; Ministral 3 3B: 0,10 $ / 0,10 $; DeepSeek V4.1 Flash 1017: 0,30 $ / 1,20 $; GLM 5.3 Flash: 0,15 $ / 0,50 $; GLM 5.3 und GLM-5.4: je 1,40 $ / 4,40 $. EUR-Preise stehen direkt auf der Seite | 2026-12-14 (Seite ohne Datum) | [Preisseite](https://docs.mistral.ai/inference/pricing) |
| Groq | GPT-OSS 120B, GPT-OSS 20B, Qwen3.8 27B (Preview), Whisper large-v3 und large-v3-turbo | 120B: 0,33 $ / 0,71 $; 20B: 0,17 $ / 0,36 $; Qwen3.8 27B: 0,80 $ / 4,00 $; Whisper large-v3: 0,111 $ je Stunde Audio, Turbo 0,04 $ je Stunde. Llama 3.1 8B und 3.3 70B nur auf Anfrage (Contact Sales) | 2026-12-14 (Seite ohne Datum) | [Modell-/Preisseite](https://console.groq.com/docs/models) |
| xAI | Grok 4.7 (Flaggschiff), Grok 4.6, Grok 4.5, Grok 4.3 | Grok 4.7: 2 $ / 6 $ bis 200 K Prompt-Token, darüber 4 $ / 12 $; Grok 4.3: 1,25 $ / 2,50 $, darüber 2,50 $ / 5,00 $. Cache-Input 0,50 $ bzw. 0,20 $ | 2026-12-14 (Seite ohne Datum) | [Preisseite](https://docs.x.ai/docs/models) |
| OpenRouter (Gateway) | 700+ Modelle von 100+ Anbietern über einen Schlüssel; 25+ Gratis-Modelle im Free-Plan | Auf Token **kein** Aufschlag (Provider-Listenpreis); Gebühr beim Guthaben-Kauf: 5,5 % Standard, 8 % Business. BYOK: 25.000 $ Listenpreis pro Monat ohne Gebühr, danach 5 %. EU-In-Region-Routing erst ab Business | 2026-12-14 (Seite ohne Datum) | [Preisseite](https://openrouter.ai/pricing) |
| Cortecs (EU/AT) | EU-Gateway aus Wien: 150+ Modelle von 10+ EU-Providern, Datenresidenz, DPA, ISO 27001, EUR-Abrechnung | 3,5 % Routing-Gebühr auf die Referenzpreise, in EUR — z. B. GPT-6.2 Astra 8,91 € / 44,54 €, Claude Opus 5.5 4,08 € / 20,42 €, Gemini 4 Carbon 4,13 € / 20,65 €, DeepSeek V4.1 Flash 1017 0,09 € / 0,55 € | 2026-12-14 (Seite ohne Datum) | [Preisliste (API)](https://api.cortecs.ai/v1/models), [Preisseite](https://cortecs.ai/pricing) |

Cortecs (Wien) tritt als dein Auftragsverarbeiter auf, führt die Modellanbieter als
Subprozessoren und routet EU-intern; damit hast du einen DPA für alle Anbieter und
Rechnungen in EUR. Die Routing-Gebühr liegt bei **3,5 %** auf die Tokenkosten — kein
Aufschlag auf Guthabenkäufe. Bei den Gateways ist der Aufschlag unterschiedlich:
OpenRouter verlangt nichts auf Token, sondern 5,5 % (Business 8 %) auf gekauftes
Guthaben, Cortecs 3,5 % auf die Nutzung. Mistral sitzt in Frankreich und nennt auf
derselben Preisseite EUR-Preise sowie die gehosteten Fremdmodelle DeepSeek V4.1 Flash
1017, GLM 5.3 Flash, GLM 5.3 und GLM-5.4.

Drei Bewegungen sind für die Kalkulation wichtig. Google schaltet **Gemini 4 Argon am
15.12.2026** ab: Anfragen an `gemini-4-argon` werden still auf **Gemini 4 Carbon** zu
dessen Preisen (4 $ / 20 $) umgeleitet. Gemini 3.8 und 3.6 Flash verdoppeln sich mit
**1.1.2027** auf 1,50 $ / 7,50 $, und Cache-Writes auf Gemini-4-Modellen kosten ab
**12.1.2027** das 1,25-Fache des Basis-Input-Preises. Bei OpenAI ist die neue
6.3-Astra-Generation mit **8 $ / 40 $** billiger als das alte `gpt-6-astra`
(10 $ / 50 $); die Ultrafast-Promo für 6.2 Astra und Sol endet am **28.2.2027**, danach
kostet Ultrafast das Sechsfache des Standardpreises. Anthropic hat die ursprünglich für
**1.9.2026** geplante Erhöhung von Sonnet 5 auf 3 $ / 15 $ gestrichen — es bleibt bei
**2 $ / 10 $**. Groq verlangt für GPT-OSS 120B weiterhin 0,33 $ / 0,71 $.

## Gratis- und Bildungsangebote

| Anbieter | Angebot | Preis | Stand | Quelle |
|---|---|---|---|---|
| Google AI Studio / Gemini | Free Tier ohne Kosten für Gemini 4 Hydrogen, Gemini 3.8 Flash, 3.6 Flash, 3.5 Flash-Lite, 3.1 Flash-Lite, Gemma 4 sowie Live-, Transcribe-, TTS- und Embedding-Modelle; **nicht** enthalten sind Carbon, Neon, Argon und 3.1 Pro Preview, ebenso wenig Bildmodelle und Grounding. Achtung Datenschutz: Inhalte im Free Tier werden laut Anbieter zur Produktverbesserung genutzt (im bezahlten Tier nicht) | 0 $ (Rate-Limits) | 2026-12-14 | [Preisseite](https://ai.google.dev/gemini-api/docs/pricing) |
| Google AI Studio / Gemini | Die Rate-Limits gelten pro Projekt (nicht pro Key) und werden in RPM / TPM / RPD gemessen; die Free-Tier-Zahlen pro Modell stehen nur eingeloggt in AI Studio, öffentlich dokumentiert ist das Prozedere (RPD-Reset um Mitternacht pazifischer Zeit) plus zwei Einzelwerte: Gemini Transcribe 1 mit 30 RPM / 100 K TPM / 300 RPD, Gemini Decision 1 mit 200 RPM / 50 K TPM / 10.000 RPD | 0 $ (Rate-Limits) | 2026-12-14 | [Rate-Limits](https://ai.google.dev/gemini-api/docs/rate-limits), [Limits im Login](https://aistudio.google.com/rate-limit) |
| Google Gemini (AT) | „Google AI Plus" für Studierende und Auszubildende 12 Monate kostenlos: höhere Nutzungslimits, 400 GB Speicher, Gemini Omni. Einschränkungen: erst **ab 18 Jahren**, gültiges Zahlungsmittel bei der Registrierung nötig, jährlicher Neu-Nachweis; Einlösung bis 31.12.2026, danach automatisch 4,99 € im Monat | 0 € (12 Monate), dann 4,99 €/Monat | 2026-12-14 | [Studierenden-Abo AT](https://gemini.google/at/students/) |
| Groq | Free Plan mit Tages-/Minuten-Limits: GPT-OSS 120B, GPT-OSS 20B und Qwen3.8 27B je 30 RPM / 1.000 RPD / 8 K TPM / 200 K TPD; GPT-OSS Safeguard 20B 3 RPM / 1.000 RPD / 2 K TPM / 200 K TPD; Whisper large-v3 und Turbo je 20 RPM / 2.000 RPD / 7,2 K Audiosesekunden pro Stunde. Die Doku nennt die Tabelle ausdrücklich eine Zusammenfassung — exakte Werte stehen in der Console | 0 $ (Rate-Limits) | 2026-12-14 | [Rate-Limits](https://console.groq.com/docs/rate-limits), [Modelle](https://console.groq.com/docs/models) |
| OpenRouter | Kostenlose Modellvarianten (`:free`): 25+ Modelle von 4 Free-Providern. Kein Prompt-Caching, **kein** EU-In-Region-Routing im Free-Plan; laut Anbieter kein Training mit deinen Daten | 0 $; 20 Anfragen/Min. und 50 Anfragen/Tag, ab 10 $ gekauftem Guthaben 1.000/Tag | 2026-12-14 | [Preisseite](https://openrouter.ai/pricing), [Limits](https://openrouter.ai/docs/api_reference/limits) |
| GitHub Education | Copilot Student kostenlos für verifizierte Schüler:innen und Studierende — High School zählt ausdrücklich als „degree- or diploma-granting program", Mindestalter 13, Nachweis über Schul-ID, Stundenplan, Zeugnis oder Bestätigung der Schule, teils Schul-E-Mail. Unbegrenzte Code-Completions, KI-Credits in nicht veröffentlichter Höhe. Einschränkung: nur automatische Modellauswahl, keine Third-Party-Agents; Berechtigung wird monatlich neu geprüft | 0 $ (Copilot Student) | 2026-12-14 | [Copilot Student](https://docs.github.com/en/copilot/how-tos/copilot-on-github/set-up-copilot/enable-copilot/set-up-for-students), [Education-Bewerbung](https://docs.github.com/en/education/about-github-education/github-education-for-students/apply-to-github-education-as-a-student) |
| GitHub Copilot | Copilot Pro kostenlos für verifizierte Lehrkräfte: 1.000 Basis- plus 500 Flex-Credits (1.500 KI-Credits im Monat), Auswahl mehrerer Modelle; ebenfalls monatliche Neubewertung (regulär 10 $ im Monat) | 0 $ (Copilot Pro) | 2026-12-14 | [Gratis-Zugang](https://docs.github.com/en/copilot/how-tos/manage-your-account/get-free-access-to-copilot-pro), [Plans](https://docs.github.com/en/copilot/get-started/plans) |
| GitHub Copilot | Copilot Free ohne Verifikation: 2.000 Completions pro Monat, Chat über ein KI-Credit-Kontingent, nur automatische Modellauswahl — der Fallback für alle, die die Education-Verifikation nicht schaffen | 0 $ | 2026-12-14 | [Plans](https://docs.github.com/en/copilot/get-started/plans) |
| Mistral (EU/FR) | Vibe Free: begrenzte Nachrichten und Web-Suchen, begrenzte Coding-Sessions, Bildgenerierung, 100+ Connectors, bis zu 5 geplante Aufgaben, Projektordner-Limit 2; Training mit deinen Daten ist abwählbar. Konkrete Zahlen zu „limited" nennt Mistral nicht | 0 $ (Pro 14,99 $/Monat) | 2026-12-14 | [Preisseite](https://mistral.ai/pricing) |
| Hugging Face | Spaces kostenlos nutzbar (CPU Basic und ZeroGPU bis 96 GB); die Inference-API ist für Gratis-Konten **nicht** kostenlos — dort gibt es keine monatlichen Credits, nur PRO (9 $/Monat) erhält 2 $ | 0 $ (nur Spaces) | 2026-12-14 | [Preisseite](https://huggingface.co/pricing), [Inference-Preise](https://huggingface.co/docs/inference-providers/pricing) |

Einige Programme passen **nicht** für eine HTL, auch wenn sie in einschlägigen Listen
stehen: **ChatGPT for Teachers** ist laut OpenAI ausschließlich für verifizierte
**US-amerikanische K-12-Lehrkräfte** (bis Juni 2028) und damit nicht für AT. Das
**Google-AI-Plus-Studierendenabo** gilt in AT erst ab 18 Jahren und verlangt ein
Zahlungsmittel — für die 14- bis 17-jährige Kernzielgruppe also nicht nutzbar. Der
**OpenRouter-Free-Plan** ist zwar gratis, bietet aber kein EU-In-Region-Routing (erst ab
Business). Und **Mistral** hat derzeit kein Bildungs- oder Gratis-API-Kontingent — der
Free-Plan betrifft nur Vibe, die API läuft über gekaufte Credits.

## Hardware für eigene Inferenz

Nur **turnkey**-Systeme: fertig montiert, vom Hersteller/OEM geliefert, Linux-supportet.
Die **Speicherbandbreite** steht in beiden Tabellen mit, weil sie bestimmt, wie viele
Sitzungen ein System parallel trägt — nicht die Speicherkapazität. Preise in EUR sind
Endkundenpreise brutto inkl. 20 % USt., sofern nicht anders angegeben.

### Kompaktklasse (bis ca. 192 GB Speicher)

| Anbieter | System | Speicher | Bandbreite | Preis | Stand | Quelle |
|---|---|---|---|---|---|---|
| NVIDIA | DGX Spark Founders Edition, GB10 Grace Blackwell, 4 TB SSD | 128 GB LPDDR5X Unified, 256 bit | 273 GB/s | 8.490,00 € brutto (PNY-gebrandete Einheit, lagernd); NVIDIA-gelabelte Einheit 9.188,75 € brutto | 2026-12-14 | [NVIDIA](https://www.nvidia.com/en-us/products/workstations/dgx-spark/), [Proshop (PNY)](https://www.proshop.at/NVIDIA-AI-computer/PNY-DGX-Spark-Founders-Edition-NVIDIA-GB10-Blackwell-GPU-128GB-RAM-4TB-SSD/3479241), [Proshop (NVIDIA)](https://www.proshop.at/NVIDIA-AI-computer/NVIDIA-DGX-Spark-Founders-Edition-GB10-Blackwell-GPU-128GB-RAM-4TB-SSD/3443655) |
| Lenovo | ThinkStation PGX, GB10, 1 TB bzw. 4 TB NVMe | 128 GB LPDDR5X Unified, 256 bit | 273 GB/s | 7.220,72 € brutto (1 TB), 10.345,60 € brutto (4 TB) | 2026-12-14 | [Lenovo PSREF](https://psref.lenovo.com/syspool/Sys/PDF/ThinkStation/ThinkStation_PGX/ThinkStation_PGX_Spec.PDF), [Proshop](https://www.proshop.at/Stationaer-Desktop/Lenovo-ThinkStation-PGX-MT-GB10-Grace-Blackwell-Superchip-128-GB-SSD-1-TB/3546573) |
| HP | ZGX Nano G1n AI Station, GB10, 4 TB NVMe | 128 GB kohärenter Unified-Speicher | k. A. bei HP (GB10-Plattform: 273 GB/s) | 8.213,68 € brutto | 2026-12-14 | [HP](https://www.hp.com/at-de/workstations/zgx-nano-ai-station.html), [Proshop](https://www.proshop.at/NVIDIA-AI-computer/HP-ZGX-Nano-G1n-AI-Station-DGX-Spark-NVIDIA-GB10-Blackwell-GPU-128GB-DDR5-4TB-PCIE-SSD/3515164) |
| ASUS | Ascent GX10, GB10, 1 TB PCIe 4.0 | 128 GB LPDDR5X | k. A. bei ASUS (GB10-Plattform: 273 GB/s) | 7.515,56 € brutto (1 TB), 8.298,90 € (2 TB), 9.924,83 € (4 TB) | 2026-12-14 | [Proshop (1 TB)](https://www.proshop.at/NVIDIA-AI-computer/ASUS-Ascent-GX10-DGX-Spark-NVIDIA-GB10-Blackwell-GPU-128GB-DDR5-1TB-PCIE-SSD/3422330), [Proshop (4 TB)](https://www.proshop.at/NVIDIA-AI-computer/ASUS-Ascent-GX10-DGX-Spark-NVIDIA-GB10-Blackwell-GPU-128GB-DDR5-4TB-PCIE-SSD/3422336) |
| Apple | Mac Studio M5 Max, 18-Core CPU / 32-Core GPU, 512 GB SSD | 36 GB Unified (48/64/128 GB optional) | 460 GB/s | ab 2.999,00 € brutto | 2026-12-14 | [Apple Tech Specs](https://www.apple.com/at/mac-studio/specs/), [Apple Shop](https://www.apple.com/at/shop/buy-mac/mac-studio) |
| Apple | Mac Studio M5 Max, 18-Core CPU / 40-Core GPU, 1 TB SSD | 48 GB Unified (64/128 GB optional) | 614 GB/s | ab 3.659,00 € brutto (Chip-Stufe; Aufpreise für 64/128 GB nennt die Seite nicht) | 2026-12-14 | [Apple Tech Specs](https://www.apple.com/at/mac-studio/specs/), [Apple Shop](https://www.apple.com/at/shop/buy-mac/mac-studio) |
| Apple | Mac Studio M5 Ultra, 30-Core CPU / 64-Core GPU | 96 GB Unified (256/512 GB optional, dann 36-Core-CPU/80-Core-GPU) | 1,2 TB/s | ab 6.599,00 € brutto | 2026-12-14 | [Apple Tech Specs](https://www.apple.com/at/mac-studio/specs/), [Apple Shop](https://www.apple.com/at/shop/buy-mac/mac-studio) |
| MINISFORUM | MS-S1 MAX, Ryzen AI Max+ 395, Radeon 8060S, 2 TB SSD | 128 GB LPDDR5X-8000 Unified | 256 GB/s² | 4.342,01 € brutto | 2026-12-14 | [AMD (Ryzen AI Max+ 395)](https://www.amd.com/en/products/processors/laptop/ryzen/ai-300-series/amd-ryzen-ai-max-plus-395.html), [Proshop](https://www.proshop.at/Stationaer-Mini-PC-Barebone/Minisforum-MS-S1-MAX-Ryzen-AI-Max-128GB-2TB/3414353) |
| HP | Z2 Mini G1a, Ryzen AI Max+ PRO 395, 2 TB SSD | 64 GB bzw. 128 GB LPDDR5X | 256 GB/s² | 4.800,88 € brutto (64 GB), 6.413,48 € brutto (128 GB) | 2026-12-14 | [AMD (Ryzen AI Max+ 395)](https://www.amd.com/en/products/processors/laptop/ryzen/ai-300-series/amd-ryzen-ai-max-plus-395.html), [Proshop (64 GB)](https://www.proshop.at/Stationaer-Desktop/HP-Workstation-Z2-G1a/3382740), [Proshop (128 GB)](https://www.proshop.at/Stationaer-Desktop/HP-Workstation-Z2-G1a/3499586) |
| GMKtec | EVO-X5 Pro, Ryzen AI Max+ PRO 495, 2 TB SSD | 192 GB LPDDR5X-8533 (verlötet) | 273 GB/s² | 6.799,00 $ (Herstellershop; 4-TB-Variante 7.099,00 $); EUR-Preis k. A. | 2026-12-14 | [GMKtec](https://www.gmktec.com/products/gmktec-evo-x5-pro-amd-ryzen-ai-max-pro-495-ai-mini-pc) |
| GMKtec | EVO-X3, Ryzen AI Max+ 395, 2 TB SSD | 128 GB LPDDR5X | 256 GB/s² | ab 3.799,99 $ (Herstellershop, 4-TB-Variante 3.999,99 $); EUR-Preis k. A. | 2026-12-14 | [GMKtec](https://www.gmktec.com/products/gmktec-evo-x3-amd-ryzen-ai-max-395-ai-mini-pc) |

Die höchste Bandbreite dieser Tabelle hat der **Mac Studio M5 Ultra (1.200 GB/s)**, die
niedrigste der **MINISFORUM MS-S1 MAX (256 GB/s)**.

² AMD nennt für die Ryzen-AI-Max-Plattform keine GB/s-Zahl, sondern nur die
Transferrate (LPDDR5X-8000 bzw. -8533) und die Busbreite (256 bit). Die Werte sind daraus
gerechnet (8000 MT/s × 256 bit ÷ 8 = 256 GB/s, 8533 MT/s × 256 bit ÷ 8 ≈ 273 GB/s) —
belegt sind also Transferrate und Interfacebreite, nicht die Bandbreite selbst. Für den
PRO 495 ließ sich keine AMD-Spezifikationsseite finden; dort ist auch die 256-bit-Breite
nur die bei Strix Halo übliche Annahme. DGX Spark, Lenovo PGX, HP ZGX Nano und ASUS GX10
nutzen dieselbe GB10-Plattform; NVIDIA und Lenovo geben dafür 273 GB/s an, HP und ASUS
nennen keine Zahl.

### Regal-/Server-Klasse (ab 256 GB Speicher)

Deckt die Ausbaustufen 256 GB, 512 GB und ≥ 1 TB ab. Die **512-GB-Klasse ist praktisch
ein Desk-Side-Monopol**: 4× RTX PRO 6000 ergeben 384 GB, 8× schon 768 GB, H200-/B200-
Systeme liegen bei 1,1–2,3 TB. Ab 1 TB gibt es heute nur 8-GPU-Rack-Server — und deren
Speicher ist über NVLink verteiltes HBM, kein zusammenhängender Adressraum; ein
2-TB-Modell läuft dort nur mit Tensor- oder Pipeline-Parallelismus.

| Anbieter | System | Speicher | Bandbreite | Bauform | Preis | Stand | Quelle |
|---|---|---|---|---|---|---|---|
| Apple | Mac Studio M5 Ultra, 30-Core CPU / 64-Core GPU, 1 TB SSD | 256 GB Unified (Klasse 256 GB) | 1,2 TB/s | Desk-Side | 12.202,70 € brutto (Straßenpreis AT, 4 Angebote) | 2026-12-14 | [Apple Tech Specs](https://www.apple.com/at/mac-studio/specs/), [Geizhals](https://geizhals.at/?fs=mac+studio+m5+ultra&in=) |
| Apple | Mac Studio M5 Ultra, 36-Core CPU / 80-Core GPU, 2 TB SSD | 512 GB Unified (Klasse 512 GB) | 1,2 TB/s | Desk-Side | 25.158,00 € brutto (Straßenpreis AT); 27.177,46 € brutto für die 1-TB-SSD-Variante | 2026-12-14 | [Apple Tech Specs](https://www.apple.com/at/mac-studio/specs/), [Geizhals](https://geizhals.at/?fs=mac+studio+m5+ultra&in=) |
| Supermicro / NVIDIA | DGX Station (GB300), ARS-511GD-NB-LCC | 748 GB kohärent — 252 GB HBM3e + 496 GB LPDDR5X (Klasse ≥ 512 GB) | 7,1 TB/s HBM3e, 396 GB/s LPDDR5X, NVLink-C2C 900 GB/s | Desk-Side (Tower, 5 HE) | 99.000 $ / 90.000 € netto | 2026-12-14 | [NVIDIA](https://www.nvidia.com/en-us/products/workstations/dgx-station/), [pi3g](https://pi3g.com/nvidia-dgx-station-available-now-for-purchase-from-us/) |
| MSI / NVIDIA | XpertStation WS300 (GB300) | 748 GB kohärent (Klasse ≥ 512 GB) | 7,1 TB/s HBM3e | Desk-Side | 108.500 $ / 100.000 € netto | 2026-12-14 | [NVIDIA](https://www.nvidia.com/en-us/products/workstations/dgx-station/), [pi3g](https://pi3g.com/nvidia-dgx-station-available-now-for-purchase-from-us/) |
| Dell / NVIDIA | Pro Max mit GB300 | 748 GB kohärent (Klasse ≥ 512 GB) | 7,1 TB/s HBM3e | Desk-Side | 201.000 $ / 185.000 € netto | 2026-12-14 | [NVIDIA](https://www.nvidia.com/en-us/products/workstations/dgx-station/), [pi3g](https://pi3g.com/nvidia-dgx-station-available-now-for-purchase-from-us/) |
| Supermicro | AS-5126GS-TNRT, 4× RTX PRO 6000 Blackwell Server Edition | 384 GB GDDR7 (Klasse 512 GB) | 1.597 GB/s pro GPU, 6,4 TB/s in Summe | Rack (5 HE) | ca. 100.000 $ netto | 2026-12-14 | [NVIDIA RTX PRO Server](https://www.nvidia.com/en-us/data-center/products/rtx-pro-server/), [RTX PRO 6000](https://www.nvidia.com/en-us/data-center/rtx-pro-6000-blackwell-server-edition/), [pi3g](https://pi3g.com/nvidia-dgx-station-gb300-compared-with-4x-8x-rtx-pro-6000-server-edition-gpu-server/) |
| Supermicro | AS-5126GS-TNRT, 8× RTX PRO 6000 Blackwell Server Edition | 768 GB GDDR7 (zwischen 512 GB und 1 TB) | 1.597 GB/s pro GPU, 12,8 TB/s in Summe | Rack (5 HE) | ca. 150.000 $ netto | 2026-12-14 | [NVIDIA RTX PRO Server](https://www.nvidia.com/en-us/data-center/products/rtx-pro-server/), [RTX PRO 6000](https://www.nvidia.com/en-us/data-center/rtx-pro-6000-blackwell-server-edition/), [pi3g](https://pi3g.com/nvidia-dgx-station-gb300-compared-with-4x-8x-rtx-pro-6000-server-edition-gpu-server/) |
| Exxact | TensorEX 5U HGX H200, TS4-115801521 | 1.128 GB HBM3e (8× 141 GB; Klasse ≥ 1024 GB) | 4,8 TB/s pro GPU, 38,4 TB/s in Summe | Rack (5 HE) | 296.274 $ netto | 2026-12-14 | [NVIDIA H200](https://www.nvidia.com/en-us/data-center/h200/), [Exxact](https://www.exxactcorp.com/Exxact-TS4-115801521-E115801521) |
| Exxact | TensorEX 10U HGX B200, TS4-154079096 | 1.440 GB HBM3e (8× 180 GB; Klasse ≥ 1024 GB) | 8 TB/s pro GPU, 64 TB/s in Summe | Rack (10 HE) | 462.429 $ netto | 2026-12-14 | [NVIDIA DGX B200](https://www.nvidia.com/en-us/data-center/dgx-b200/), [Exxact](https://www.exxactcorp.com/Exxact-TS4-154079096-E154079096) |
| Exxact | TensorEX 8U HGX B300, TS4-198437339 | 2.304 GB HBM3e (8× 288 GB; Klasse ≥ 1024 GB) | 8 TB/s pro GPU, 64 TB/s in Summe (gerechnet) | Rack (8 HE) | 553.883 $ netto | 2026-12-14 | [NVIDIA HGX](https://www.nvidia.com/en-us/data-center/hgx/), [Exxact](https://www.exxactcorp.com/Exxact-TS4-198437339-E198437339) |

Die höchste Bandbreite dieser Tabelle hat der **Exxact TensorEX 8U HGX B300 (64 TB/s in
Summe)**, die niedrigste der **Mac Studio M5 Ultra (1,2 TB/s)**. Ein direkter Vergleich
der Summenbandbreiten ist unfair — 8-GPU-Rack-Server verteilen sie über acht GPUs und
NVLink, der Mac über einen einzigen Speicherpool.

Nicht in der Tabelle, weil kein belastbarer Preis vorliegt: **NVIDIA DGX B200**
(1.440 GB HBM3e, 64 TB/s, NVLink 14,4 TB/s) und **DGX B300** (2,1 TB HBM3e) — beide
verkauft NVIDIA nur auf Anfrage; **Lenovo ThinkSystem SR675 V3** (bis 8× H200, 38,4 TB/s,
3 HE), **Dell PowerEdge XE9680**, **HPE ProLiant/GX** und **GIGABYTE G593** — deren
Herstellerseiten nennen keinen Listenpreis, und belastbare Händlerlistings waren nicht
auffindbar. Diese Systeme liegen technisch in derselben Klasse. **Lambda** verkauft keine
Systeme, sondern Kapazität: die Preisseite listet GPU-Stundensätze, für den Kauf gibt es
nur „talk to our team". Auffällig bleibt, dass ein 8×-RTX-PRO-6000-Server für rund
150.000 $ netto 768 GB GDDR7 liefert — deutlich billiger als die 1-TB-HBM-Klasse, aber
ohne deren Bandbreite und ohne kohärenten Speicher. Nur die DGX Station bewirbt einen
zusammenhängenden Pool (748 GB kohärent über NVLink-C2C); für die 8-GPU-HGX- und
DGX-Systeme ließ sich auf den Herstellerseiten kein einheitlicher Adressraum belegen.

### Was Parallelität begrenzt

_Stand: 2026-11-13._

Ob ein System viele gleichzeitige Chats trägt, entscheidet nicht der Speicher, sondern die
**Speicherbandbreite**: pro generiertem Token wird das Modell einmal durch den Speicher
gelesen. Parallele Sessions teilen sich denselben Bandbreiten-Topf — doppelt so viele
Sessions heißt halb so viele Tok/s pro Session.

- **Dichte Modelle:** Bytes pro Token = Modellgröße. Ein 70B-Modell in Q4 (~40 GB) liest
  ~40 GB pro Token; auf 273 GB/s sind das rund 4–7 tok/s für *alle* Sessions zusammen.
- **MoE-Modelle** (z. B. gpt-oss-120B, Qwen3-30B-A3B) lesen nur die aktiven Experten
  (~3–5B Parameter) und laufen dadurch um ein Vielfaches schneller — mehr Parallelität bei
  gleicher Hardware.
- **Kapazität ist nicht Parallelität:** 192 GB erlauben ein größeres Modell, nicht mehr
  gleichzeitige Nutzer. Bei gleicher Bandbreite sinkt die Parallelität sogar, weil pro Token
  mehr gelesen wird.
- **Prefill und Batching** kosten Rechenleistung: Systeme mit vLLM/TensorRT-LLM und
  FP4/FP8-Tensorcores verkraften Lastspitzen besser als solche mit MLX/llama.cpp.

Faustregel bei gleichem Modell und gleicher Quantisierung: **höchste Bandbreite = meiste
parallele Sessions.** Kein System der Kompaktklasse trägt eine ganze Schulklasse
(25 gleichzeitige Sessions) — dafür braucht es diskrete GPUs ab etwa 1,6 TB/s.

### Beschaffungsweg über die BBG

_Stand: 2026-10-26._

| Thema | Stand |
|---|---|
| Zugang | Bundesschulen sind BBG-Abnehmerin. Die Grundsatzvereinbarung ist kostenfrei und enthält zwei e-Shop-Zugänge. |
| Preise | Katalogpreise gibt es ausschließlich im e-Shop nach Login. Öffentlich sind nur Vertrags- und Ausschreibungslisten (GZ-Nummern, Termine). |
| PCs & Workstations | „PCs & 13 Zoll 2 in 1" (GZ 3401.04830) — individuell konfigurierte PCs, Notebooks und Workstations. |
| Server | Eigene Rahmenvereinbarung „Serversysteme, Netzwerkkomponenten und Storagesysteme" (GZ 3401.03804). Neuvergabe als SSN 2026-2 (neun Hersteller-Lose, u. a. Supermicro; abrufbar ab 2026-11-20) und SSN 2026-3 (Palo Alto, Cisco; ab 2027-01-22). |
| GPU ab 256 GB | Nicht belegt. Das laufende Verfahren SSN 2026-3 hat nur zwei Lose (Palo Alto, Cisco) und nennt weder im Vertrag noch im Preisblatt eine GPU-Position; das Preisblatt von SSN 2026-2 ist nach Fristablauf nicht mehr abrufbar. |

Quellen: [Aktuelle Verträge](https://www.bbg.gv.at/information/aktuelle-vertraege) · [Aktuelle Ausschreibungen](https://www.bbg.gv.at/information/aktuelle-ausschreibungen) · [SSN 2026-3 im Vergabeportal](https://bbg.vergabeportal.at/Detail/257753)

Hinweis: Hardwarepreise schwanken stark (Speichermangel 2026), und Enterprise-Systeme
werden oft nur auf Anfrage angeboten. Die genannten Preise sind Listen-, Distributor- oder
als solche gekennzeichnete Straßenpreise, teils ohne Umsatzsteuer. Innerhalb einer
Silizium-Generation liegen die OEM-Preise weit auseinander: dieselbe GB300-Hardware der
DGX Station kostet je nach Hersteller 90.000 € bis 185.000 € netto. Vor einer Beschaffung
aktuelle Angebote des Händlers einholen.

---

**Wichtig:** Preise ändern sich schnell. Prüfe vor einer Entscheidung immer beim Anbieter
selbst nach — die Angaben hier sind Momentaufnahmen mit Datum.

---

Zurück zur [Startseite](#/) · [Status](status.md) · [Milestones](milestones.md) · [Gratis-Modelle](gratis-modelle.md)

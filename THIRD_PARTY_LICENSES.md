# Licences tierces et inventaire des composants — Apsil (`apsil.eu`)

> Version française suivie de la version anglaise intégrale à parité / *Full English version follows below.*

---

## Français

Ce document inventorie l'ensemble des composants, polices, définitions de protocole, poids OCR et outils liés à l'écosystème **Apsil** (`https://github.com/apsil-eu/apsil-contracts`, `apsil-agent`, `apsil-web`). Il complète [LICENSE](LICENSE) (`MIT` + notice `cig-oss/starcitizen-sdk`) et [NOTICE.md](NOTICE.md).

### 1. Licences applicatives & frontière 3 tiers

| Composant | Dépôt / Distribution | Licence |
|---|---|---|
| **`apsil-contracts`** (schémas, tokens, `release-manifest.json`, `debrief/` verrouillé) | [`https://github.com/apsil-eu/apsil-contracts`](https://github.com/apsil-eu/apsil-contracts) | **`MIT`** + notice SDK + **`SIL OFL 1.1`** (polices) |
| **Tier 1 (`default-pack.public.js`)** : **18 archétypes procéduraux génériques v2** + **100 % vectoriel SVG original** (6 SVG) | [`https://github.com/apsil-eu/apsil-web`](https://github.com/apsil-eu/apsil-web) | **`MIT`** (compatible `AGPL-3.0`) |
| **`apsil-agent`** (profil `public-local` : `.NET 10 LTS`, `OcrShareExporter`, `SoloHud`, `Audio`, poids OCR `v1`/`v4`) | [`https://github.com/apsil-eu/apsil-agent`](https://github.com/apsil-eu/apsil-agent) | **`AGPL-3.0`** + CLA (`CONTRIBUTING.md`) |
| **`apsil-web`** (site, portail, API `.NET 10`, `packages/replay-core/`, vérificateur `debrief-share.js` verrouillé `PINNED_ROOT_KEYS = []`) | [`https://github.com/apsil-eu/apsil-web`](https://github.com/apsil-eu/apsil-web) | **`AGPL-3.0`** + CLA (`CONTRIBUTING.md`) + lien footer **`§13`** |
| **Pack optionnel Tier 2** (`/packs/apsil-base-pack.js`, `.json.gz`, `LICENSE_FANMADE_PACK.txt`) | Hébergé séparément (opt-in, jamais auto-chargé, hors GitHub) | **Propriétaire non-commercial (`All Rights Reserved`, hors `AGPL-3.0` / hors `MIT`)** |

**Financement** : projet **100 % autofinancé**, zéro collecte de dons active ni prévue, zéro publicité, zéro sponsor, zéro paywall.

### 2. Runtime Agent Windows & Viewer autonome (zéro dépendance tierce embarquée)

- **Agent Windows (`apsil-agent`)** : **`.NET 10 LTS`** (`net10.0-windows10.0.19041.0` x64), `AllowUnsafeBlocks=false`, `TreatWarningsAsErrors=true`, **0 package NuGet externe**, zéro droit admin/UAC, zéro écriture registre. Utilise uniquement les APIs système Win32/WinRT (`Windows.Media.Ocr`, soumises à l'EULA Windows de Microsoft). Modules locaux passifs inclus en `public-local` : `OcrShareExporter` (zéro octet gRPC), `SoloHud` et `Audio` (`Enabled = false` par défaut).
- **Viewer hors-ligne (`packages/replay-core`)** : **0 package npm**, **0 CDN**, **0 requête réseau (`CSP connect-src 'none'`)**, APIs Web standard (WebGL, Canvas 2D, `DecompressionStream`, `FileReader`).
- **Zéro asset `.p4k`** extrait de *Star Citizen* : les **18 archétypes procéduraux génériques v2** et les 6 fichiers SVG (**100 % vectoriel SVG original**) sont originaux et procéduraux.

### 3. Protocole & Schémas Star Citizen (`cig-oss/starcitizen-sdk`)

- **Fichiers officiels** : `schemas-sdk/sc/game/telemetry/v1/{api,types}.proto`, resynchronisés depuis le dépôt officiel **`cig-oss/starcitizen-sdk`**, tag **`sc-5.0.4`** (commit **`6142464d`** / `6142464dc436238ea2b69ba714de5605272742ea`).
- **Licence applicable** : *Star Citizen Developer Terms and Licence* (Cloud Imperium Games / Roberts Space Industries). Usage gratuit, non commercial, projet indépendant non affilié ni approuvé par RSI/CIG.
- **Allowlist gRPC strictement lecture seule** : uniquement `TelemetryStream` et `ListTriggerableActions`. Zéro appel `TriggerGameAction`.

### 4. Polices SIL Open Font License 1.1 (auto-hébergées)

Les **16 fichiers `.woff2`** distribués sous `design-tokens/assets/fonts/` sont auto-hébergés localement et couverts par [OFL.txt](design-tokens/assets/fonts/OFL.txt) (**SIL Open Font License, Version 1.1**) :

| Famille | Copyright / Titulaire | Licence |
|---|---|---|
| **Chakra Petch** | Copyright 2018 The Chakra Petch Project Authors | **SIL OFL 1.1** |
| **IBM Plex Sans** | Copyright © 2017-2018 IBM Corp. (Reserved Font Name `"Plex"`) | **SIL OFL 1.1** |
| **IBM Plex Mono** | Copyright © 2017-2018 IBM Corp. (Reserved Font Name `"Plex"`) | **SIL OFL 1.1** |

### 5. Poids OCR entraînés (Gate G7 — `AGPL-3.0`)

- Les poids d'inférence runtime **`models/ocr_mini_cnn_v1.bin`** et **`models/ocr_mini_cnn_v4.bin`** sont distribués sous **`GNU AGPL-3.0`** avec `apsil-agent` (même licence que le code source applicatif).
- **Zéro police Microsoft redistribuée** : aucun fichier de police Microsoft (`.ttf` / `.otf`) n'est inclus ni redistribué dans aucun dépôt, miroir public ou archive de release. Les jeux d'entraînement internes ne sont pas redistribuables. Le moteur de repli **`Windows.Media.Ocr`** fonctionne de façon 100 % indépendante sans aucun fichier `.bin`.
- Les scripts d'entraînement hors-ligne (privés à vie, jamais distribués) utilisent uniquement PyTorch (`BSD-3-Clause`), NumPy (`BSD-3-Clause`), Pillow (`HPND / MIT-CMU`) et la stdlib Python (`PSF License`).

### 6. Synchronisation d'horloge (opt-in) & packs utilisateur

- **SNTP (`time.cloudflare.com:123`)** : strictement opt-in (`EnableSntp = false` par défaut), UDP 123 en lecture seule (*Cloudflare Terms of Service*), sans modifier l'horloge système ni transmettre de donnée joueur.
- **Endpoint stateless `GET /time`** (algorithme de Cristian) : strictement opt-in (`EnableBackendTime = false` par défaut), réservé à l'agent desktop — le lecteur web reste strictement `CSP connect-src 'none'`.
- **Import de packs utilisateur (`apsil_unified_pack/1`)** : aucun pack tiers n'est inclus dans les dépôts publics. Le viewer `Apsil Replay` permet uniquement l'import local volontaire côté client (`FileReader`, plafond anti-bombe `64 MiB`, zéro upload).

### 7. Outils de build & QA (non distribués)

| Outil | Usage | Licence |
|---|---|---|
| **SDK .NET 10 LTS** (`net10.0-windows10.0.19041.0`) | Compilation sans droits admin, `AllowUnsafeBlocks=false` | MIT / Microsoft .NET Library Terms |
| **Windows PowerShell 5.1 / pwsh** | Scripts de build, tests et validation CI | Microsoft Windows EULA / MIT |
| **Microsoft Edge Headless (CDP)** | Validation E2E automatisée du viewer | Microsoft Software License Terms |
| **Git & GitHub CLI (`gh`)** | Gestion de versions et releases | GPL-2.0 (`git`) / MIT (`gh`) |

### 8. Contact

- **Support, vie privée & incidents (24 h)** : `contact@apsil.eu` (`https://apsil.eu`).

---

## English

This document inventories all components, fonts, protocol definitions, OCR weights, and build tools associated with the **Apsil** ecosystem (`https://github.com/apsil-eu/apsil-contracts`, `apsil-agent`, `apsil-web`). It supplements [LICENSE](LICENSE) (`MIT` + `cig-oss/starcitizen-sdk` notice) and [NOTICE.md](NOTICE.md).

### 1. Application Licenses & 3-Tier Boundary

| Component | Repository / Distribution | License |
|---|---|---|
| **`apsil-contracts`** (schemas, tokens, `release-manifest.json`, locked `debrief/`) | [`https://github.com/apsil-eu/apsil-contracts`](https://github.com/apsil-eu/apsil-contracts) | **`MIT`** + SDK notice + **`SIL OFL 1.1`** (fonts) |
| **Tier 1 (`default-pack.public.js`)**: **18 generic procedural archetypes v2** + **100% original SVG vector graphics** (6 SVGs) | [`https://github.com/apsil-eu/apsil-web`](https://github.com/apsil-eu/apsil-web) | **`MIT`** (`AGPL-3.0` compatible) |
| **`apsil-agent`** (`public-local` profile: `.NET 10 LTS`, `OcrShareExporter`, `SoloHud`, `Audio`, OCR weights `v1`/`v4`) | [`https://github.com/apsil-eu/apsil-agent`](https://github.com/apsil-eu/apsil-agent) | **`AGPL-3.0`** + CLA (`CONTRIBUTING.md`) |
| **`apsil-web`** (site, portal, `.NET 10` API, `packages/replay-core/`, locked `debrief-share.js` verifier `PINNED_ROOT_KEYS = []`) | [`https://github.com/apsil-eu/apsil-web`](https://github.com/apsil-eu/apsil-web) | **`AGPL-3.0`** + CLA (`CONTRIBUTING.md`) + **`§13`** footer link |
| **Optional Tier 2 pack** (`/packs/apsil-base-pack.js`, `.json.gz`, `LICENSE_FANMADE_PACK.txt`) | Hosted separately (opt-in, never auto-loaded, off GitHub) | **Proprietary non-commercial (`All Rights Reserved`, outside `AGPL-3.0` / outside `MIT`)** |

**Funding**: **100% self-funded**, zero donation collection (active or planned), zero ads, zero sponsors, zero paywalls.

### 2. Windows Agent Runtime & Standalone Viewer (Zero Bundled Third-Party Packages)

- **Windows Agent (`apsil-agent`)**: **`.NET 10 LTS`** (`net10.0-windows10.0.19041.0` x64), `AllowUnsafeBlocks=false`, `TreatWarningsAsErrors=true`, **0 external NuGet packages**, zero admin/UAC rights, zero registry writes. Uses only Windows system Win32/WinRT APIs (`Windows.Media.Ocr`, governed by the Microsoft Windows EULA). Passive local modules included in `public-local`: `OcrShareExporter` (zero gRPC bytes), `SoloHud`, and `Audio` (`Enabled = false` by default).
- **Offline Viewer (`packages/replay-core`)**: **0 npm packages**, **0 CDN**, **0 network requests (`CSP connect-src 'none'`)**, standard Web APIs (WebGL, Canvas 2D, `DecompressionStream`, `FileReader`).
- **Zero `.p4k` assets** extracted from *Star Citizen*: the **18 generic procedural archetypes v2** and 6 SVG files (**100% original SVG vector graphics**) are original and procedural.

### 3. Star Citizen Protocol & Schemas (`cig-oss/starcitizen-sdk`)

- **Official files**: `schemas-sdk/sc/game/telemetry/v1/{api,types}.proto`, resynchronized from the official **`cig-oss/starcitizen-sdk`** repository, tag **`sc-5.0.4`** (commit **`6142464d`** / `6142464dc436238ea2b69ba714de5605272742ea`).
- **Applicable license**: *Star Citizen Developer Terms and Licence* (Cloud Imperium Games / Roberts Space Industries). Free, non-commercial, independent project neither affiliated with nor endorsed by RSI/CIG.
- **Strict read-only gRPC allowlist**: `TelemetryStream` and `ListTriggerableActions` only. Zero `TriggerGameAction` calls.

### 4. Self-Hosted SIL Open Font License 1.1 Fonts

The **16 `.woff2` files** under `design-tokens/assets/fonts/` are self-hosted locally and covered by [OFL.txt](design-tokens/assets/fonts/OFL.txt) (**SIL Open Font License, Version 1.1**):

| Family | Copyright / Holder | License |
|---|---|---|
| **Chakra Petch** | Copyright 2018 The Chakra Petch Project Authors | **SIL OFL 1.1** |
| **IBM Plex Sans** | Copyright © 2017-2018 IBM Corp. (Reserved Font Name `"Plex"`) | **SIL OFL 1.1** |
| **IBM Plex Mono** | Copyright © 2017-2018 IBM Corp. (Reserved Font Name `"Plex"`) | **SIL OFL 1.1** |

### 5. Trained OCR Weights (Gate G7 — `AGPL-3.0`)

- Runtime inference weights **`models/ocr_mini_cnn_v1.bin`** and **`models/ocr_mini_cnn_v4.bin`** are distributed under **`GNU AGPL-3.0`** with `apsil-agent` (same license as the application source code).
- **Zero Microsoft fonts redistributed**: no Microsoft font files (`.ttf` / `.otf`) are included or redistributed in any repository, public mirror, or release archive. Internal training datasets are not redistributable. The independent **`Windows.Media.Ocr`** fallback works fully without any `.bin` file.
- Offline training scripts (permanently private, never distributed) rely solely on PyTorch (`BSD-3-Clause`), NumPy (`BSD-3-Clause`), Pillow (`HPND / MIT-CMU`), and Python stdlib (`PSF License`).

### 6. Opt-In Clock Synchronization & User Packs

- **SNTP (`time.cloudflare.com:123`)**: strictly opt-in (`EnableSntp = false` by default), read-only UDP 123 (*Cloudflare Terms of Service*), never alters the Windows system clock and transmits no player data.
- **Stateless `GET /time` endpoint** (Cristian's algorithm): strictly opt-in (`EnableBackendTime = false` by default), desktop agent only — the web viewer remains strictly `CSP connect-src 'none'`.
- **User-supplied packs (`apsil_unified_pack/1`)**: no third-party pack is bundled in public repositories. `Apsil Replay` only supports voluntary client-side local import (`FileReader`, `64 MiB` anti-bomb limit, zero upload).

### 7. Build & QA Tools (Not Distributed)

| Tool | Purpose | License |
|---|---|---|
| **.NET 10 LTS SDK** (`net10.0-windows10.0.19041.0`) | Non-admin build, `AllowUnsafeBlocks=false` | MIT / Microsoft .NET Library Terms |
| **Windows PowerShell 5.1 / pwsh** | Build, test, and CI validation scripts | Microsoft Windows EULA / MIT |
| **Microsoft Edge Headless (CDP)** | Automated viewer E2E validation | Microsoft Software License Terms |
| **Git & GitHub CLI (`gh`)** | Version control and releases | GPL-2.0 (`git`) / MIT (`gh`) |

### 8. Contact

- **Support, Privacy & Incidents (24h)**: `contact@apsil.eu` (`https://apsil.eu`).

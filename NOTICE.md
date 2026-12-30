# Notice de conformité, indépendance et vie privée — Apsil (`apsil.eu`)

## Français

- **Indépendance** : Apsil (`apsil.eu`) est un projet communautaire indépendant et non officiel. Il n'est ni affilié, ni approuvé, ni sponsorisé, ni supporté par Roberts Space Industries (RSI) ou Cloud Imperium Games (CIG).
- **Compatibilité SDK** : compatible avec Star Citizen 5.0+ via les définitions Protobuf officielles **`cig-oss/starcitizen-sdk`** tag **`sc-5.0.4`** (commit `6142464d`), en lecture passive des flux autorisés sur le poste de l'utilisateur.
- **Intégrité du jeu** : zéro droit administrateur / UAC, zéro écriture registre, zéro lecture mémoire, zéro injection DLL / hook DirectX ou Vulkan, zéro extraction `.p4k`, zéro appel `TriggerGameAction` (allowlist stricte `TelemetryStream` et `ListTriggerableActions` uniquement). Runtime Agent **`.NET 10 LTS`** (`net10.0-windows10.0.19041.0` x64, `AllowUnsafeBlocks=false`, zéro package NuGet externe).
- **Matrice des licences** :
  - **`apsil-contracts`** ([`https://github.com/apsil-eu/apsil-contracts`](https://github.com/apsil-eu/apsil-contracts)) & Tier 1 (`default-pack.public.js` : archétypes procéduraux génériques originaux, **100 % vectoriel SVG original**) : **`MIT`** (contributions sous **DCO 1.1 / *inbound=outbound* `MIT`**, + **`SIL OFL 1.1`** pour les 16 polices auto-hébergées — `Copyright © 2017-2018 IBM Corp.` et `Copyright 2018 The Chakra Petch Project Authors`).
  - **`apsil-agent`** ([`https://github.com/apsil-eu/apsil-agent`](https://github.com/apsil-eu/apsil-agent)) & **`apsil-web`** ([`https://github.com/apsil-eu/apsil-web`](https://github.com/apsil-eu/apsil-web)) : **`GNU AGPL-3.0`** (contributions sous **DCO 1.1 / *inbound=outbound* `AGPL-3.0`** dans `CONTRIBUTING.md`, sans dual-licensing commercial ; lien footer **`AGPL-3.0 §13`** sur `apsil.eu` / `portal` / `replay`).
  - **Poids OCR entraînés** (`models/ocr_mini_cnn_v1.bin` & `models/ocr_mini_cnn_v4.bin`) : distribués sous **`GNU AGPL-3.0`** avec `apsil-agent` (Gate G7 : zéro fichier de police Microsoft redistribué ; jeux d'entraînement internes non redistribuables ; fallback `Windows.Media.Ocr` 100 % indépendant et fonctionnel sans fichier `.bin`).
  - **Pack optionnel Tier 2** (`/packs/apsil-base-pack.js` + `.json.gz` + `LICENSE_FANMADE_PACK.txt`) : **propriétaire non-commercial (`All Rights Reserved`, hors `AGPL-3.0` / hors `MIT`)**, hébergé séparément hors GitHub, opt-in uniquement, jamais auto-chargé.
- **Fonctions locales passives en `public-local`** :
  - **`OcrShareExporter`** : export volontaire post-session issu uniquement de l'OCR `r_DisplayInfo` (**zéro octet gRPC**).
  - **`SoloHud`** et **`Audio`** : surimpression visuelle et alertes audio PCM 100 % locales et passives (`Enabled = false` par défaut, zéro réseau, zéro entrée simulée côté jeu).
- **Frontière `DebriefShare`** : les schémas `debrief/` et le vérificateur client `debrief-share.js` sont publics et auditables mais **cryptographiquement verrouillés (`PINNED_ROOT_KEYS = []`)** tant qu'aucun accord écrit RSI n'est reçu. L'exportateur et l'endpoint d'émission de certificats sont strictement absents de `public-local` et des miroirs publics.
- **Autofinancement** : **100 % autofinancé**, zéro collecte de dons active ni prévue, zéro publicité, zéro sponsor commercial, zéro paywall.
- **Données & RGPD (§4 et §5 Developer Terms)** : en profil `public-local` et lecteur web `CSP connect-src 'none'`, aucune télémétrie ne quitte l'appareil du joueur. Avant installation, l'utilisateur est informé des données lues localement, de leur finalité et de leur suppression.
- **Support, vie privée & incidents (24 h)** : `contact@apsil.eu`. Tout incident de sécurité affectant le SDK ou les données utilisateurs est traité et notifié sous 24 heures.
- **Inventaire des licences tierces** : voir [THIRD_PARTY_LICENSES.md](THIRD_PARTY_LICENSES.md).

---

## English

- **Independence**: Apsil (`apsil.eu`) is an independent, unofficial community project. It is not affiliated with, endorsed by, sponsored by, or supported by Roberts Space Industries (RSI) or Cloud Imperium Games (CIG).
- **SDK Compatibility**: compatible with Star Citizen 5.0+ via the official Protobuf definitions from **`cig-oss/starcitizen-sdk`** tag **`sc-5.0.4`** (commit `6142464d`), passively reading authorized local streams on the user's machine.
- **Game Integrity**: zero administrator / UAC rights, zero Windows registry writes, zero memory reading, zero DLL injection / DirectX or Vulkan hooks, zero `.p4k` extraction, zero `TriggerGameAction` calls (strict read-only allowlist: `TelemetryStream` and `ListTriggerableActions` only). Agent runtime: **`.NET 10 LTS`** (`net10.0-windows10.0.19041.0` x64, `AllowUnsafeBlocks=false`, zero external NuGet packages).
- **Licensing Matrix**:
  - **`apsil-contracts`** ([`https://github.com/apsil-eu/apsil-contracts`](https://github.com/apsil-eu/apsil-contracts)) & Tier 1 (`default-pack.public.js`: original generic procedural archetypes, **100% original SVG vector graphics**): **`MIT`** (contributions under **DCO 1.1 / *inbound=outbound* `MIT`**, + **`SIL OFL 1.1`** for the 16 self-hosted fonts — `Copyright © 2017-2018 IBM Corp.` and `Copyright 2018 The Chakra Petch Project Authors`).
  - **`apsil-agent`** ([`https://github.com/apsil-eu/apsil-agent`](https://github.com/apsil-eu/apsil-agent)) & **`apsil-web`** ([`https://github.com/apsil-eu/apsil-web`](https://github.com/apsil-eu/apsil-web)): **`GNU AGPL-3.0`** (contributions under **DCO 1.1 / *inbound=outbound* `AGPL-3.0`** in `CONTRIBUTING.md`, zero commercial dual-licensing; **`AGPL-3.0 §13`** footer link on `apsil.eu` / `portal` / `replay`).
  - **Trained OCR weights** (`models/ocr_mini_cnn_v1.bin` & `models/ocr_mini_cnn_v4.bin`): distributed under **`GNU AGPL-3.0`** with `apsil-agent` (Gate G7: zero Microsoft font files redistributed; internal training datasets not redistributable; independent `Windows.Media.Ocr` fallback works with zero `.bin` files).
  - **Optional Tier 2 pack** (`/packs/apsil-base-pack.js` + `.json.gz` + `LICENSE_FANMADE_PACK.txt`): **proprietary non-commercial (`All Rights Reserved`, outside `AGPL-3.0` / outside `MIT`)**, hosted separately outside GitHub, opt-in only, never auto-loaded.
- **Local Passive Features in `public-local`**:
  - **`OcrShareExporter`**: voluntary post-session export derived solely from `r_DisplayInfo` OCR (**zero gRPC bytes**).
  - **`SoloHud`** and **`Audio`**: 100% local, passive visual overlay and PCM audio alerts (`Enabled = false` by default, zero network traffic, zero simulated game input).
- **`DebriefShare` Boundary**: the `debrief/` schemas and client verifier `debrief-share.js` are public and auditable but **cryptographically locked (`PINNED_ROOT_KEYS = []`)** pending written RSI approval. The exporter and certificate-issuance endpoint are strictly absent from `public-local` and public mirrors.
- **Self-Funding**: **100% self-funded**, zero donation collection (active or planned), zero ads, zero commercial sponsors, zero paywalls.
- **Data & GDPR (§4 & §5 Developer Terms)**: in `public-local` mode and the `CSP connect-src 'none'` web viewer, no telemetry leaves the player's device. Before installation, users are informed of locally read data, its purpose, and deletion controls.
- **Support, Privacy & Incidents (24h)**: `contact@apsil.eu`. Any security incident affecting the SDK or user data is triaged and notified within 24 hours.
- **Third-Party License Inventory**: see [THIRD_PARTY_LICENSES.md](THIRD_PARTY_LICENSES.md).

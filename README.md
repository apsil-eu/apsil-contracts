# Apsil Contracts

[![Apsil](design-tokens/assets/logo-primary.svg)](https://apsil.eu/)

**Shared open specifications, JSON Schemas, binary `.apreplay` documentation, official Star Citizen SDK `.proto` definitions, and design tokens for [Apsil](https://apsil.eu/).**

[Website (`apsil.eu`)](https://apsil.eu/) · [Replay Viewer (`replay.apsil.eu`)](https://replay.apsil.eu/) · [Security & Trust Center](https://apsil.eu/security.html) · [Discord](https://discord.gg/XgQJ6UKEfp) · [`apsil-agent`](https://github.com/apsil-eu/apsil-agent) · [`apsil-web`](https://github.com/apsil-eu/apsil-web)

> **Beta (`0.9.x`) Notice:** Verified against **Star Citizen `5.0.4`** using the official [`cig-oss/starcitizen-sdk`](https://github.com/cig-oss/starcitizen-sdk) (tag `sc-5.0.4`, commit `6142464d`). Apsil is a solo-maintained open-source community project with best-effort compatibility as the game updates.

---

## What's Inside

| Directory | Contents |
|---|---|
| `telemetry/` | `UnifiedTelemetryFrame` `0.4` specification, binary **`.apreplay` v1..v6** format documentation (`OUTPUT_FORMAT.md`, magic `"APREPLAY"`), JSON Schemas Draft 2020-12 (`unified-telemetry-frame-0.4`, `apsil-session-1`, `apsil-unified-pack-1`), and synthetic `parity-vectors.json` |
| `debrief/` | 3 JSON Schema Draft 2020-12 definitions for `DebriefShare` (`apsil_share_manifest`, `apsil_install_cert`, `apsil_debrief_package`) — **public and auditable, cryptographically locked (`PINNED_ROOT_KEYS = []`)** in `apsil-web` pending written RSI approval |
| `schemas-sdk/` | Official read-only `.proto` definitions synchronized from [`cig-oss/starcitizen-sdk`](https://github.com/cig-oss/starcitizen-sdk) (`sc-5.0.4` / `6142464d`) |
| `design-tokens/` | Canonical *Carbone & Amber Avionics* tokens (`tokens.css`, `tokens.json`), 6 original vector SVGs, and 16 self-hosted **SIL OFL 1.1** fonts (`Chakra Petch`, `IBM Plex Sans`, `IBM Plex Mono`, `fonts/OFL.txt`) |
| `scripts/` | Schema & parity-vector validator (`validate-schemas.mjs`) |

*(Central runtime release versions and checksums live in [`apsil-web/release-manifest.json`](https://github.com/apsil-eu/apsil-web/blob/main/release-manifest.json).)*

---

## Quickstart & Validation

Clone the repository and validate all JSON Schemas and parity vectors with Node.js 22+:

```bash
# Metadata and JSON syntax check (zero dependencies)
node scripts/validate-schemas.mjs

# Full JSON Schema Draft 2020-12 validation with AJV (matches CI)
npm --prefix /tmp/ajv-check install --no-save ajv@8 ajv-formats@3
NODE_PATH=/tmp/ajv-check/node_modules node scripts/validate-schemas.mjs --require-ajv
```

For pilots looking to record or view replays rather than inspect contracts:

- **Watch replays in your browser**: open **[https://replay.apsil.eu/](https://replay.apsil.eu/)**.
- **Record flights on Windows**: download **[Apsil Agent](https://github.com/apsil-eu/apsil-agent)** ([Quickstart](https://github.com/apsil-eu/apsil-agent/blob/main/QUICKSTART.md)).

---

## Non-Goals

- **No game assets or `.p4k` data**: contains only original schemas, synthetic parity vectors, original SVGs, SIL OFL 1.1 fonts, and upstream open-source SDK `.proto` files.
- **No action/automation contracts**: strictly scoped to read-only telemetry (`TelemetryStream`, `ListTriggerableActions`); zero automated input or `TriggerGameAction` specifications.
- **No unapproved real-time relay specs**: real-time specifications pending written RSI agreement are excluded from this public repository.
- **No monetization or 24/7 commercial SLA**: 100% self-funded open-source project, no ads, no sponsors, no paywalls, and no active or planned donations.

---

## Related Repositories

| Repository | Purpose | License |
|---|---|---|
| [`apsil-eu/apsil-contracts`](https://github.com/apsil-eu/apsil-contracts) | Binary/JSON schemas, SDK `.proto` definitions, design tokens & fonts | `MIT` + `SIL OFL 1.1` |
| [`apsil-eu/apsil-agent`](https://github.com/apsil-eu/apsil-agent) | Windows `.NET 10 LTS` local telemetry & OCR recorder | `GNU AGPL-3.0` |
| [`apsil-eu/apsil-web`](https://github.com/apsil-eu/apsil-web) | 3D/2D Replay Viewer, static landing site, optional Portal & `.NET 10` API | `GNU AGPL-3.0` (Tier 1 pack: `MIT`) |

---

## License, Contributing & Independence

- **License**: Specifications, schemas, scripts, and original SVGs in `apsil-contracts` are licensed under **MIT** (see [LICENSE](LICENSE), [NOTICE.md](NOTICE.md), and [THIRD_PARTY_LICENSES.md](THIRD_PARTY_LICENSES.md)). Bundled fonts (`design-tokens/assets/fonts/OFL.txt`: `IBM Plex Sans`, `IBM Plex Mono`, `Chakra Petch`) are licensed under **SIL OFL 1.1**. Upstream `.proto` files under `schemas-sdk/` retain their original `cig-oss/starcitizen-sdk` notice.
- **Contributing**: Contributions use **Developer Certificate of Origin (DCO 1.1, `Signed-off-by:`)** with **inbound=outbound `MIT`** licensing (no manual CLA). Include `git commit -s` on every commit and ensure zero `.p4k` assets, CIG copyrighted assets, secrets, or personal `Client ID`s.
- **Independence**: Apsil (`apsil.eu`) is an independent, unofficial, **100% self-funded** community project. It is not affiliated with, endorsed by, sponsored by, or supported by Roberts Space Industries (RSI) or Cloud Imperium Games (CIG). Contact: `contact@apsil.eu`.

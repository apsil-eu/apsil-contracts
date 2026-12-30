# Changelog — apsil-contracts (`apsil-eu/apsil-contracts`)

All notable public changes to **apsil-contracts** will be documented in this file starting from the public beta release.

## v0.9.0 (2026-12-30) — Initial Public Beta (`MIT` + `SIL OFL 1.1`, DCO 1.1)

- Initial public beta release under **MIT** + **SIL OFL 1.1** (DCO 1.1 / *inbound=outbound* `MIT`, zero manual CLA):
  - `design-tokens/`: Dark Cockpit Carbon & Amber tokens (WCAG AA `--text-muted: #94A3B8`, `.v-btn:disabled`), 16 `.woff2` `SIL OFL 1.1` fonts, and 6 original vector SVGs.
  - `telemetry/`: `.apreplay` v6 binary format specification & parity vectors (magic `APREPLAY`), `unified-telemetry-frame-0.4.schema.json` (`clock_sync_source`), `apsil-unified-pack-1.schema.json` (`pack_format 2.1`: `maps_25d`, `tracks_3d`, hidden checkpoints, typed walls/obstacles & optional `ES256` `meta.signature`), and `apsil-session-1.schema.json` (`videoClips[]`, `videoSplitRatio`, `syncStatus`, `matchSource`, interval bookmarks).
  - `debrief/`: locked post-session sharing schemas pending written RSI approval.
  - `schemas-sdk/`: official read-only `cig-oss/starcitizen-sdk` `.proto` definitions (`sc-5.0.4`).
  - `scripts/validate-schemas.mjs`: JSON Schema Draft 2020-12 CI validation (`ajv`) and GitHub issue/PR templates (`.github/`).

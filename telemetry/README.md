# telemetry/

Contrats canoniques de télémétrie locale et de packs **Apsil** :

- [OUTPUT_FORMAT.md](OUTPUT_FORMAT.md) : spécification `UnifiedTelemetryFrame` **`0.4`** et format binaire delta compressé **`.apreplay` v1..v6** (magic **`"APREPLAY"`**, section `13` `V06OcrQualityExt`, `cam_dir` en angles Euler degrés `[-180, +180]`, `ocr_*_ctc_conf` `float64` `[0.0..1.0]`, plafond anti-bombe 64 Mio).
- [unified-telemetry-frame-0.4.schema.json](unified-telemetry-frame-0.4.schema.json) : JSON Schema Draft 2020-12 de `UnifiedTelemetryFrame` v0.4.
- [apsil-session-1.schema.json](apsil-session-1.schema.json) : JSON Schema Draft 2020-12 de `apsil_session/1` (`.apsil-session.json`, aligné sur `buildSessionManifest()` de `replay-core`).
- [apsil-unified-pack-1.schema.json](apsil-unified-pack-1.schema.json) : JSON Schema Draft 2020-12 du format de pack ouvert `apsil_unified_pack/1` (`pack_format: "2.0"`, 0 UV, import client opt-in).
- [parity-vectors.json](parity-vectors.json) : vecteurs de test 100 % synthétiques de parité binaire C# ↔ JS v1..v6 (magic `"APREPLAY"`, zéro donnée issue du jeu).

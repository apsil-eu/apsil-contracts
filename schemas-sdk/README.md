# `schemas-sdk/` — Définitions Protobuf officielles (`cig-oss/starcitizen-sdk`)

- [sc/game/telemetry/v1/api.proto](sc/game/telemetry/v1/api.proto) (`3 664` octets, SHA-256 : `85C348CC15324809...`)
- [sc/game/telemetry/v1/types.proto](sc/game/telemetry/v1/types.proto) (`26 760` octets, SHA-256 : `52D0AA4ED4842076...`)

## Provenance officielle

Resynchronisé directement depuis le dépôt officiel Cloud Imperium Games **`cig-oss/starcitizen-sdk`** (GitHub) :
- **Chemin amont** : `crates/sc-telemetry-proto/proto/sc/game/telemetry/v1/{api,types}.proto`
- **Commit SHA (`main`)** : `6142464dc436238ea2b69ba714de5605272742ea` (`6142464d`)
- **Message / release amont** : `Publish Star Citizen SDK sc-5.0.4` (`2026-12-18T16:13:16Z`)
- **Date de synchronisation** : `2026-12-23`

*Note* : les définitions proviennent exclusivement du dépôt officiel **`cig-oss/starcitizen-sdk`**. Le package `sc.game.telemetry.v1` et le service `GameTelemetryService` (`TelemetryStream`, `TriggerGameAction`, `ListTriggerableActions`) sont strictement compatibles.

## Licence & garde-fou lecture seule

- Ces fichiers restent soumis aux **Star Citizen Developer Terms and Licence** (`cig-oss/starcitizen-sdk`).
- **Allowlist stricte côté Apsil Agent** : seules les RPC en lecture seule **`TelemetryStream`** et **`ListTriggerableActions`** sont autorisées. **`TriggerGameAction`** est bloqué par `H2GrpcClient.ValidateRpcPath` et vérifié par `SafetyAuditTests`.

# `debrief/` — Schémas `DebriefShare` (publics, auditables, verrouillés)

## Français

Ce répertoire publie les **3 schémas JSON Schema Draft 2020-12** du format de partage post-session `DebriefShare` à des fins d'**auditabilité publique** (notamment pour la revue par Roberts Space Industries / Cloud Imperium Games) :

- [apsil_share_manifest.schema.json](apsil_share_manifest.schema.json) : manifeste de consentement signé ECDSA P-256 v1.1 (`apsil_share_manifest/1`, profil `debrief_v1`, clé publique contre-signée, expiration max 30 jours).
- [apsil_install_cert.schema.json](apsil_install_cert.schema.json) : payload JWS compact `apsil_install_cert/1` contre-signant une clé publique d'installation (90 jours, zéro donnée joueur ni télémétrie Star Citizen).
- [apsil_debrief_package.schema.json](apsil_debrief_package.schema.json) : enveloppe `.apdebrief` (`apsil_debrief_package/1`) regroupant un manifeste et un payload `.apreplay` filtré `debrief_v1`.

### État d'activation & garde-fou cryptographique

- **Vérificateur client public verrouillé** : dans `apsil-web` (`packages/replay-core/app/debrief-share.js`), le vérificateur hors-ligne est publié à des fins d'audit avec **`PINNED_ROOT_KEYS = []`** — il est **cryptographiquement inopérant** tant qu'aucun accord écrit RSI n'est reçu.
- **Exportateur & émission de certificats exclus** : l'exportateur client `DebriefShare` et l'endpoint serveur `POST /auth/share-key-cert` sont **strictement absents du profil `public-local`** et des miroirs publics. Aucun certificat `apsil_install_cert/1` n'est émis ni distribué avant accord écrit RSI.
- **Frontière avec `live/`** : les spécifications temps réel `apsil.live.v1` restent dans le répertoire privé `live/`, intégralement exclu du miroir public `apsil-contracts`.

---

## English

This directory publishes the **3 JSON Schema Draft 2020-12 schemas** defining the `DebriefShare` post-session sharing format for **public auditability** (including review by Roberts Space Industries / Cloud Imperium Games):

- [apsil_share_manifest.schema.json](apsil_share_manifest.schema.json): ECDSA P-256 signed consent manifest v1.1 (`apsil_share_manifest/1`, profile `debrief_v1`, counter-signed installation public key, 30-day max expiry).
- [apsil_install_cert.schema.json](apsil_install_cert.schema.json): compact JWS payload `apsil_install_cert/1` counter-signing an installation public key (90-day validity, zero player identity or Star Citizen telemetry).
- [apsil_debrief_package.schema.json](apsil_debrief_package.schema.json): `.apdebrief` envelope (`apsil_debrief_package/1`) bundling a manifest and a `debrief_v1`-filtered `.apreplay` payload.

### Activation Status & Cryptographic Lock

- **Public client verifier locked**: in `apsil-web` (`packages/replay-core/app/debrief-share.js`), the offline verifier is published for auditability with **`PINNED_ROOT_KEYS = []`** — it is **cryptographically inactive** pending written RSI approval.
- **Exporter & certificate issuance excluded**: the `DebriefShare` client exporter and the `POST /auth/share-key-cert` server endpoint are **strictly absent from the `public-local` profile** and from public mirrors. No `apsil_install_cert/1` certificate is issued or distributed before written RSI approval.
- **Boundary with `live/`**: real-time `apsil.live.v1` specifications remain in the private `live/` directory, which is 100% excluded from the public `apsil-contracts` mirror.

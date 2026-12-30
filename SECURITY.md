# Politique de sécurité — Apsil (`apsil.eu`)

## Français

### Signalement privé d'une vulnérabilité

Ne publiez jamais de faille, secret, jeton ou passphrase dans une Issue publique.

- **Canal** : `contact@apsil.eu` (objet : `[INCIDENT-SEC]`) ou *GitHub Private Vulnerability Reporting* sur les dépôts publics [`https://github.com/apsil-eu/`](https://github.com/apsil-eu/apsil-contracts).
- **Engagement de traitement** :
  1. Accusé de réception et triage initial en urgence.
  2. Confinement et rotation des clés ou jetons si applicable.
  3. **Notification sous 24 heures** à RSI Support pour tout incident mettant en risque les joueurs, le SDK ou RSI (Developer Terms §5), et information des utilisateurs concernés (RGPD Art. 33/34).

### Règles d'hygiène & protection des données

- Zéro secret, passphrase, fichier `.local.json`, clé privée, capture `.jsonl` / `.apreplay`, archive de session non publique, fichier `.p4k` ou poids d'entraînement dans les dépôts.
- Passphrase gRPC locale et jetons de rafraîchissement protégés par Windows DPAPI (`CurrentUser`).
- Politique CSP stricte (`connect-src 'none'`, zéro CDN, zéro requête réseau) sur le site statique et le lecteur `Apsil Replay`.
- Dépôt **100 % autofinancé** (zéro collecte de dons active ni prévue).

---

## English

### Private Vulnerability Reporting

Never post a vulnerability, secret, token, or passphrase in a public Issue.

- **Channel**: `contact@apsil.eu` (subject: `[INCIDENT-SEC]`) or *GitHub Private Vulnerability Reporting* on the public [`https://github.com/apsil-eu/`](https://github.com/apsil-eu/apsil-contracts) repositories.
- **Response Commitment**:
  1. Urgent acknowledgement and initial triage.
  2. Containment and key/token rotation where applicable.
  3. **Notification within 24 hours** to RSI Support for any incident putting players, the SDK, or RSI at risk (Developer Terms §5), and notification to affected users (GDPR Art. 33/34).

### Hygiene & Data Protection Rules

- Zero secrets, passphrases, `.local.json` files, private keys, `.jsonl` / `.apreplay` captures, non-public session archives, `.p4k` assets, or training weights committed to repositories.
- Local gRPC passphrase and refresh tokens protected using Windows DPAPI (`CurrentUser`).
- Strict CSP (`connect-src 'none'`, zero CDN, zero network requests) on the static site and `Apsil Replay` viewer.
- **100% self-funded** project (zero donation collection, active or planned).

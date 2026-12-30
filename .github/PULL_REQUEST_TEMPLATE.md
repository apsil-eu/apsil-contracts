## Summary

<!-- Briefly describe the schema, token, or specification change and its backward-compatibility impact. -->

- Related issue: <!-- #123 or N/A -->

## Verification

<!-- Note schema validation / parity-vector results. -->

## Mandatory Checklist

- [ ] **DCO 1.1 & inbound=outbound license**: Every commit includes a `Signed-off-by:` line (`git commit -s`) certifying the [Developer Certificate of Origin 1.1](https://developercertificate.org/) using a privacy-safe email (recommended: GitHub `noreply`), and my contribution is licensed under **MIT** (or **SIL OFL 1.1** for font assets).
- [ ] **Original work & IP/privacy hygiene**: Zero `.p4k` files, zero CIG copyrighted assets, zero `<text>`/`<tspan>`/`<image>` tags in SVGs, zero secrets, zero `Client ID`s, and synthetic parity vectors only (zero real captures).
- [ ] **Read-only boundary preserved**: Strictly read-only telemetry contracts only (zero `TriggerGameAction` or unapproved real-time relay contracts).
- [ ] **Verification script passed**: `node scripts/validate-schemas.mjs` (and `node scripts/validate-schemas.mjs --require-ajv` when AJV Draft 2020-12 is installed) passed cleanly.

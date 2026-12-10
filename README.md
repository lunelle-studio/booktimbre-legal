# Booktimbre Legal & Support Pages

Static English-only HTML/CSS legal and support site (zero JavaScript) for **Booktimbre** (`com.lunellestudio.booktimbre`) by **Lunelle Studio**.

## Files

- `index.html` — Legal & support hub
- `privacy.html` — Privacy Policy (operator identity, legal bases, providers & locations, retention, rights for US/CA/UK/AU/NZ/SG)
- `terms.html` — Terms of Service (auto-renewing subscriptions, free trial, AI disclaimer, EULA)
- `support.html` — Support, `#account-deletion` guide, and FAQ
- `styles.css` — Dual light/dark theme (`prefers-color-scheme`) and mobile-safe responsive styles
- `README.md` — Deployment and app environment configuration

All links use relative `./` paths with zero JavaScript, external CDNs, fonts, cookies, or trackers.

## Publishing to GitHub Pages

This repository (`lunelle-studio/booktimbre-legal`) is published with GitHub Pages from branch **`main`**, folder **`/ (root)`**. Merging a pull request into `main` updates the live site. When a policy changes, update the Effective Date on the changed page(s) and the "Last Updated" date in `index.html`.

Live pages:
- Hub: `https://lunelle-studio.github.io/booktimbre-legal/`
- Privacy Policy: `https://lunelle-studio.github.io/booktimbre-legal/privacy.html`
- Terms of Service: `https://lunelle-studio.github.io/booktimbre-legal/terms.html`
- Support: `https://lunelle-studio.github.io/booktimbre-legal/support.html`
- Account Deletion (Google Play / App Store): `https://lunelle-studio.github.io/booktimbre-legal/support.html#account-deletion`

## Configuring Booktimbre App Environment

Set these public environment variables in your Booktimbre `.env` and EAS environment (`eas.json` / Expo dashboard):

```env
EXPO_PUBLIC_PRIVACY_URL=https://lunelle-studio.github.io/booktimbre-legal/privacy.html
EXPO_PUBLIC_TERMS_URL=https://lunelle-studio.github.io/booktimbre-legal/terms.html
EXPO_PUBLIC_SUPPORT_URL=https://lunelle-studio.github.io/booktimbre-legal/support.html
```

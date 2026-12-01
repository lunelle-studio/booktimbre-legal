# Booktimbre Legal & Support Pages

Static bilingual (English default, Korean toggle) legal and support site for **Booktimbre** (`com.lunellestudio.booktimbre`) by **Lunelle Studio**.

## Files

- `index.html` — Legal & support hub
- `privacy.html` — Privacy Policy (Zero-Audio Retention, subprocessors, permissions, rights)
- `terms.html` — Terms of Service (auto-renewing subscriptions, 7-day trial, AI disclaimer, EULA)
- `support.html` — Support, `#account-deletion` guide, and FAQ
- `styles.css` — Dual light/dark theme (`prefers-color-scheme`) and mobile-safe responsive styles
- `lang.js` — Client-side EN/KO switcher (`?lang=` -> `localStorage` -> `en`)
- `README.md` — Deployment and app environment configuration

All links use relative `./` paths with zero external CDNs, fonts, cookies, or trackers.

## Publishing to GitHub Pages

1. Initialize and push this directory to a GitHub repository (for example, `booktimbre-legal`):
   ```bash
   cd /Users/lewiskim/workspace/booktimbre-legal
   git init
   git add .
   git commit -m "Add Booktimbre legal and support pages"
   git branch -M main
   git remote add origin https://github.com/<your-github-username>/booktimbre-legal.git
   git push -u origin main
   ```
2. In the GitHub repository, open **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to **Deploy from a branch**, select branch **`main`** and folder **`/ (root)`**, then save.
4. Your pages will be served at:
   - Hub: `https://<your-github-username>.github.io/booktimbre-legal/`
   - Privacy Policy: `https://<your-github-username>.github.io/booktimbre-legal/privacy.html`
   - Terms of Service: `https://<your-github-username>.github.io/booktimbre-legal/terms.html`
   - Support: `https://<your-github-username>.github.io/booktimbre-legal/support.html`
   - Account Deletion (Google Play / App Store): `https://<your-github-username>.github.io/booktimbre-legal/support.html#account-deletion`

## Configuring Booktimbre App Environment

Set these public environment variables in your Booktimbre `.env` and EAS environment (`eas.json` / Expo dashboard):

```env
EXPO_PUBLIC_PRIVACY_URL=https://<your-github-username>.github.io/booktimbre-legal/privacy.html
EXPO_PUBLIC_TERMS_URL=https://<your-github-username>.github.io/booktimbre-legal/terms.html
EXPO_PUBLIC_SUPPORT_URL=https://<your-github-username>.github.io/booktimbre-legal/support.html
```

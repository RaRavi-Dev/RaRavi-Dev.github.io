# RaRavi-Dev.github.io

https://raravi-dev.github.io/

Personal showcase website for Android apps published by **RaRavi-Dev** on the Google Play Store.

## Structure

- `index.html` — Main page with developer intro, search bar + Search button, and searchable list of apps with icons and one-liners.
- `assets/js/apps-data.js` — App catalog (`window.APPS_CATALOG`) and search/filter logic.
- `assets/css/styles.css` — Shared responsive styling with automatic light/dark mode support.
- `assets/icons/` — App icons (currently `cardtrack.svg`).
- `apps/cardtrack/index.html` — CardTrack details page (features, technical stack, Google Play Store link, and Privacy Policy link).
- `apps/cardtrack/privacy/index.html` — Play Store–ready Privacy Policy page for CardTrack (`https://raravi-dev.github.io/apps/cardtrack/privacy/`).

## Before Publishing

1. Create a public repository named `RaRavi-Dev.github.io` inside the `RaRavi-Dev` GitHub organization.
2. In `apps/cardtrack/index.html`, update the Google Play URL (`id=com.example.cardtrack`) if you change your release `applicationId`.
3. In `apps/cardtrack/privacy/index.html`, replace `raravi.dev@example.com` with your real developer contact email.
4. Push this directory to the `main` branch and enable **Settings → Pages → Deploy from a branch (`main` / `/ (root)`)**.

## Adding Another App Later

1. Add the app's icon to `assets/icons/`.
2. Duplicate `apps/cardtrack/` into `apps/<new-app>/` and update its details + `privacy/index.html`.
3. Add a new entry to `window.APPS_CATALOG` in `assets/js/apps-data.js`.

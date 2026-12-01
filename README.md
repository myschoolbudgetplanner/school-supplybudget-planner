# School Supply Budget Planner

A responsive, installable school supply budget planner with an English interface and an offline app shell.

## Files

- `index.html` — planner page
- `style.css` — mobile-friendly mint and teal design
- `app.js` — add and remove supplies, calculate totals, track the budget, and save data locally
- `manifest.json` and `service-worker.js` — install and offline support
- `icon-192.png` and `icon-512.png` — app icons

## Publish with GitHub Pages

Upload every file in this folder to the root of the existing `school-supply-budget-planner` repository, replacing the old files with the same names. Keep the filenames and folder structure. Then open **Settings → Pages**, select **Deploy from a branch**, choose `main` and `/(root)`, and save.

After the site is published, open it once while online so the service worker can cache the app files. The supply list and budget are saved in the current browser on the current device; there is no cloud sync.

## Install

- Android: open the published HTTPS website in Chrome and use the install prompt or browser menu.
- iPhone: open it in Safari, tap **Share**, then **Add to Home Screen**.

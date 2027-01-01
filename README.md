# Unit Porter HQE II — Digital Request Book (2027)

Mobile-first Progressive Web App (PWA) for **Unit Porter / Unit PPK, Hospital Queen Elizabeth II (Ext: 1240)**.

## Repository Files
- `index.html` — Complete Digital Request Book app (EN/BM, Light/Dark/Auto theme, Two-Tier Ratio, Live 2027 YTD).
- `manifest.json` — Web App Manifest for Android/iOS full-screen Home Screen installation.
- `sw.js` — Network-first Service Worker for PWA install banners and fast loading.
- `icon-192.png`, `icon-512.png`, `apple-touch-icon.png` — Cobalt & Cerulean Request Book Home Screen icons.

## Deployment Steps
1. Deploy `RequestBookAndDraft.gs` inside your **Roster Unit Porter 2027** Google Sheet (`Deploy -> New deployment -> Web app -> Execute as: Me -> Access: Anyone`).
2. Copy the `https://script.google.com/macros/s/.../exec` URL and paste it into `const API_URL = "";` near the top of `<script>` in `index.html`.
3. Upload all 7 files above to the root of your GitHub repository.
4. Enable **Settings -> Pages -> Branch: `main` / `/ (root)` -> Save**.
5. Open your GitHub Pages HTTPS link on phone and tap **Install App** to pin it next to Linen Scanner & Pager.
/**
 * ============================================================================
 * UNIT PORTER HQE II — DIGITAL REQUEST BOOK SERVICE WORKER
 * ============================================================================
 * Network-first strategy:
 *   - Always fetches latest index.html & manifest.json when online so updates
 *     and orientation changes apply immediately.
 *   - Never caches Google Apps Script API requests (live 2027 Roster & AI scan).
 *   - Falls back to cache only if offline.
 * ============================================================================
 */
const CACHE_NAME = "porter-request-book-v5";
const CORE_ASSETS = [
  "./",
  "./index.html",
  "./manifest.json",
  "./icon-192.png",
  "./icon-512.png",
  "./apple-touch-icon.png"
];

// Install: pre-cache core shell & activate immediately
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(CORE_ASSETS))
      .catch(() => {})
      .then(() => self.skipWaiting())
  );
});

// Activate: purge older cache versions & take control immediately
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys
          .filter((key) => key !== CACHE_NAME)
          .map((oldKey) => caches.delete(oldKey))
      ))
      .then(() => self.clients.claim())
  );
});

// Fetch: bypass Apps Script/Google APIs; network-first for app shell & assets
self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;

  const url = new URL(req.url);

  // Never intercept live Google Apps Script or external API calls
  if (
    url.hostname.includes("script.google.com") ||
    url.hostname.includes("script.googleusercontent.com") ||
    url.hostname.includes("googleapis.com") ||
    url.origin !== self.location.origin
  ) {
    return;
  }

  event.respondWith(
    fetch(req)
      .then((networkResp) => {
        if (networkResp && networkResp.status === 200) {
          const respClone = networkResp.clone();
          caches.open(CACHE_NAME)
            .then((cache) => cache.put(req, respClone))
            .catch(() => {});
        }
        return networkResp;
      })
      .catch(() => caches.match(req).then((cached) => cached || caches.match("./index.html")))
  );
});

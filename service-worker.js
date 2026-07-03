const CACHE_NAME = "gram-arogya-v1";
const ASSETS = [
  "./",
  "./index.html",
  "./css/style.css",
  "./css/animations.css",
  "./css/responsive.css",
  "./js/app.js",
  "./js/search.js",
  "./js/theme.js",
  "./js/doctor.js",
  "./js/hospital.js",
  "./js/voice.js",
  "./js/dashboard.js"
];

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)));
});

self.addEventListener("fetch", (event) => {
  event.respondWith(caches.match(event.request).then((cached) => cached || fetch(event.request)));
});

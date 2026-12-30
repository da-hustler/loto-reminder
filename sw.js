"use strict";

/* This file keeps a copy of the app on the device, so it opens offline.

   IMPORTANT: change VERSION each time any app file changes. Otherwise people
   who already use the app will keep seeing the old copy. */

const VERSION = "1";
const PREFIX = "loto-reminder-";
const CACHE = PREFIX + VERSION;

const FILES = [
  "./",
  "index.html",
  "styles.css",
  "app.js",
  "manifest.webmanifest",
  "icons/icon.svg",
  "icons/icon-192.png",
  "icons/icon-512.png"
];

// Save a fresh copy of every file. If one fails, none are used.
self.addEventListener("install", (event) => {
  const requests = FILES.map((file) => new Request(file, { cache: "reload" }));
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(requests)));
});

// Remove old copies of this app only. Other apps can share this web address.
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((names) => Promise.all(
      names
        .filter((name) => name.startsWith(PREFIX) && name !== CACHE)
        .map((name) => caches.delete(name))
    ))
  );
});

// Use the saved copy first, then the network.
self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  event.respondWith(
    caches.open(CACHE)
      .then((cache) => cache.match(event.request, { ignoreSearch: true }))
      .then((saved) => saved || fetch(event.request))
  );
});

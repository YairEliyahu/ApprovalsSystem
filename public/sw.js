self.addEventListener("install", (event) => {
  event.waitUntil(self.skipWaiting());
});

self.addEventListener("activate", (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener("fetch", () => {
  // הבקשות נשארות רגילות. המאזין קיים כדי שכרום יאפשר התקנה למסך הבית.
});

/* The Way: service worker. Shows reminder notifications sent by the scheduled function
   (functions/index.js) and opens the app when one is tapped. Messages are data-only:
   { title, body, url }. Every push must show a notification (iPhone requires it). */

self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));

self.addEventListener("push", event => {
  let d = {};
  try {
    const raw = event.data ? event.data.json() : {};
    d = raw.data || raw; // FCM wraps the fields in "data"
  } catch (e) {}
  const title = d.title || "The Way";
  const body = d.body || "Time for your practice.";
  event.waitUntil(self.registration.showNotification(title, {
    body,
    icon: "icon-512.png",
    badge: "icon-512.png",
    tag: d.tag || "the-way-reminder",
    data: { url: d.url || "./" }
  }));
});

self.addEventListener("notificationclick", event => {
  event.notification.close();
  const url = new URL((event.notification.data && event.notification.data.url) || "./", self.registration.scope).href;
  event.waitUntil((async () => {
    const all = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
    for (const c of all) {
      if (c.url.startsWith(self.registration.scope) && "focus" in c) return c.focus();
    }
    return self.clients.openWindow(url);
  })());
});

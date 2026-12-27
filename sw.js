// sw.js v18 - Multi-ID Stack + Deep-Link Navigation + PNG Badge
self.addEventListener("install", function (event) {
  self.skipWaiting();
});

self.addEventListener("activate", function (event) {
  event.waitUntil(clients.claim());
});

self.addEventListener("push", function (event) {
  let data = { title: "ZonexChat", body: "New message on ZonexChat!", url: "/" };
  try {
    if (event.data) data = Object.assign(data, event.data.json());
  } catch (e) {
    if (event.data) data.body = event.data.text();
  }

  // Unique tag per ID + sender so multiple IDs never overwrite each other
  const uniqueTag = data.tag || ("zx-notif-" + Date.now() + "-" + Math.random().toString(36).slice(2, 6));

  event.waitUntil(
    self.registration.showNotification(data.title, {
      body: data.body,
      icon: ["", "favicon.png"].join("/"),
      badge: ["", "badge.png?v=18"].join("/"),
      vibrate: [180, 90, 180],
      tag: uniqueTag,
      renotify: true,
      data: { url: data.url || "/" }
    })
  );
});

self.addEventListener("notificationclick", function (event) {
  event.notification.close();
  const targetUrl = (event.notification.data && event.notification.data.url) || "/";

  event.waitUntil(
    clients.matchAll({ type: "window", includeUncontrolled: true }).then(function (clientList) {
      for (let i = 0; i < clientList.length; i++) {
        const client = clientList[i];
        if ("focus" in client) {
          if ("navigate" in client && targetUrl !== "/") {
            client.navigate(targetUrl);
          }
          return client.focus();
        }
      }
      if (clients.openWindow) return clients.openWindow(targetUrl);
    })
  );
});

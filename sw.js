// sw.js v19 - Suppress Push When App Tab is Actively Visible + Multi-ID Stack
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

  const uniqueTag = data.tag || ("zx-notif-" + Date.now() + "-" + Math.random().toString(36).slice(2, 6));

  event.waitUntil(
    clients.matchAll({ type: "window", includeUncontrolled: true }).then(function (clientList) {
      // Check karein ki kya user ka tab abhi screen par open aur visible hai
      const isAppVisible = clientList.some(function (c) {
        return c.visibilityState === "visible" || c.focused === true;
      });

      // Agar user abhi site chala raha hai aur yeh Admin Broadcast nahi hai, to phone notification mat dikhayein
      const isAdminBroadcast = uniqueTag.indexOf("zx-admin-broadcast") === 0;
      if (isAppVisible && !isAdminBroadcast) {
        return;
      }

      return self.registration.showNotification(data.title, {
        body: data.body,
        icon: ["", "favicon.png"].join("/"),
        badge: ["", "badge.png?v=19"].join("/"),
        vibrate: [180, 90, 180],
        tag: uniqueTag,
        renotify: true,
        data: { url: data.url || "/" }
      });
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

self.addEventListener("push", function (event) {
  let data = { title: "ZonexChat", body: "New update available!", url: "/" };
  try {
    if (event.data) data = Object.assign(data, event.data.json());
  } catch (e) {
    if (event.data) data.body = event.data.text();
  }

  event.waitUntil(
    self.registration.showNotification(data.title, {
      body: data.body,
      icon: "/favicon.png",
            badge: "data:image/svg+xml,%3Csvg xmlns='http://w3.org' viewBox='0 0 96 96'%3E%3Ctext x='48' y='74' font-family='Arial,sans-serif' font-weight='900' font-size='82' fill='%23ffffff' text-anchor='middle'%3EZ%3C/text%3E%3C/svg%3E",

      vibrate: [200, 100, 200],
      data: { url: data.url || "/" }
    })
  );
});

self.addEventListener("notificationclick", function (event) {
  event.notification.close();
  const targetUrl = event.notification.data?.url || "/";
  event.waitUntil(
    clients.matchAll({ type: "window", includeUncontrolled: true }).then((clientList) => {
      for (const client of clientList) {
        if ("focus" in client) return client.focus();
      }
      if (clients.openWindow) return clients.openWindow(targetUrl);
    })
  );
});

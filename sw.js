// sw.js v16 — Auto-Generated Flipped Z+C PNG Badge (No external file needed)
self.addEventListener("install", function (event) {
  self.skipWaiting();
});

self.addEventListener("activate", function (event) {
  event.waitUntil(clients.claim());
});

async function buildFlippedZCBadgeUrl() {
  try {
    if (typeof OffscreenCanvas !== "undefined") {
      const c = new OffscreenCanvas(96, 96);
      const ctx = c.getContext("2d");
      ctx.strokeStyle = "#ffffff";
      ctx.fillStyle = "#ffffff";
      ctx.lineCap = "round";
      ctx.lineJoin = "round";

      // Flipped 'C' + Seamless Bottom-Left Tail
      ctx.lineWidth = 7.5;
      ctx.beginPath();
      ctx.moveTo(27, 23);
      ctx.bezierCurveTo(42, 10, 69, 12, 80, 31);
      ctx.bezierCurveTo(88, 46, 85, 65, 72, 75);
      ctx.bezierCurveTo(60, 84, 44, 83, 32, 76);
      ctx.lineTo(21, 85);
      ctx.lineTo(25, 70);
      ctx.stroke();

      // Stylish Italic Serif 'Z' Inside
      ctx.font = "italic 900 46px Georgia, serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("Z", 44, 49);

      const blob = await c.convertToBlob({ type: "image/png" });
      return URL.createObjectURL(blob);
    }
  } catch (e) {}
  return "/favicon.png";
}

self.addEventListener("push", function (event) {
  let data = { title: "ZonexChat", body: "New message on ZonexChat!", url: "/" };
  try {
    if (event.data) data = Object.assign(data, event.data.json());
  } catch (e) {
    if (event.data) data.body = event.data.text();
  }

  event.waitUntil(
    buildFlippedZCBadgeUrl().then(function (badgeUrl) {
      return self.registration.showNotification(data.title, {
        body: data.body,
        icon: "/favicon.png",
        badge: badgeUrl,
        vibrate: [180, 90, 180],
        tag: data.tag || "zonex-alert",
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
        if ("focus" in clientList[i]) return clientList[i].focus();
      }
      if (clients.openWindow) return clients.openWindow(targetUrl);
    })
  );
});

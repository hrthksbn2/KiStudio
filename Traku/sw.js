const CACHE_NAME = "traku-pages-v669";
const APP_SHELL = [
  "./index.html",
  "./styles.css",
  "./app.js",
  "./pwa.js",
  "./manifest.json",
  "./LOGO.jpeg",
  "./fonts/Square.ttf",
  "./fonts/Symtext.ttf",
  "./fonts/TT Octosquares Trial Bold.ttf",
  "./fonts/Digital Play St.ttf",
  "./fonts/Pixel Digivolve.otf",
  "./fonts/digitalism.ttf",
  "./fonts/wwDigital.ttf",
  "./fonts/ARCADECLASSIC.TTF",
  "./fonts/ELEKTRA_.ttf",
  "./assets/icons/add.svg?v=344",
  "./assets/icons/calendar.svg?v=344",
  "./assets/icons/home.svg?v=344",
  "./assets/icons/journal.svg?v=344",
  "./assets/icons/dashboard.svg?v=344",
  "./assets/icons/settings.svg?v=344",
  "./assets/icons/copy.svg?v=375",
  "./assets/icons/paste.svg?v=375",
  "./assets/icons/save.svg?v=375",
  "./assets/icons/apply.svg?v=493",
  "./assets/icons/cancel.svg?v=375",
  "./assets/icons/delete.svg?v=375",
  "./assets/icons/rename.svg?v=375",
  "./assets/icons/undo.svg?v=375",
  "./assets/icons/redo.svg?v=375",
  "./assets/icons/overwrite.svg?v=375",
  "./assets/icons/yes.svg?v=376",
  "./assets/icons/no.svg?v=376",
  "./assets/icons/tick.svg?v=417",
  "./assets/icons/setting.svg?v=376",
  "./assets/icons/tablejournal.svg?v=381",
  "./assets/icons/tablewrite.svg?v=381",
  "./assets/icons/add2.svg?v=381",
  "./assets/icons/color.svg?v=381",
  "./assets/icons/reset.svg?v=381",
  "./assets/icons/font.svg?v=392",
  "./assets/icons/graph.svg?v=394",
  "./assets/icons/change.svg?v=1",
  "./assets/icons/opacity.svg?v=392",
  "./assets/icons/size.svg?v=392",
  "./assets/icons/swipe.svg?v=457",
  "./assets/icons/sunrise.svg?v=409",
  "./assets/icons/sun2.svg?v=409",
  "./assets/icons/sunset.svg?v=409",
  "./assets/icons/moonrise.svg?v=409",
  "./assets/icons/moonset.svg?v=409",
  "./assets/icons/type.svg?v=392",
  "./assets/icons/import.svg?v=1",
  "./assets/icons/export.svg?v=1",
  "./assets/icons/animation.svg?v=479",
  "./assets/icons/enable.svg?v=479",
  "./assets/icons/disable.svg?v=479",
  "./assets/icons/disenable.svg?v=479",
  "./assets/icons/mute.svg?v=479",
  "./assets/icons/unmute.svg?v=479",
  "./assets/icons/refresh.svg?v=2",
  "./assets/icons/reset2.svg?v=479",
  "./assets/icons/save2.svg?v=479",
  "./assets/icons/setting2.svg?v=479",
  "./assets/icons/setting3.svg?v=1",
  "./assets/icons/info.svg?v=1",
  "./assets/icons/hold.svg?v=1",
  "./assets/icons/swipe2.svg?v=1",
  "./assets/icons/milestone.svg?v=2",
  "./assets/icons/handright.svg?v=1",
  "./assets/icons/sound.svg?v=479",
];

self.addEventListener("install", event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    await Promise.all(APP_SHELL.map(async path => {
      const url = new URL(path, self.registration.scope);
      const request = new Request(url.href, { cache: "reload" });
      const response = await fetch(request);
      if (!response.ok) throw new Error("Failed to refresh app shell: " + path);
      await cache.put(url.href, response);
    }));
    // Keep the new worker in "waiting" until the user chooses Update.
  })());
});

self.addEventListener("message", event => {
  if (event.data && event.data.type === "TRAKU_ACTIVATE_UPDATE") {
    self.skipWaiting();
  }
});

self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    const oldCaches = (await caches.keys()).filter(
      name => name.startsWith("traku-") && name !== CACHE_NAME
    );
    await Promise.all(oldCaches.map(name => caches.delete(name)));
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  if (request.mode === "navigate") {
    event.respondWith((async () => {
      try {
        const response = await fetch(request, { cache: "no-store" });
        if (response.ok) {
          const cache = await caches.open(CACHE_NAME);
          await cache.put("./index.html", response.clone());
        }
        return response;
      } catch (error) {
        const cached = await caches.match(request) || await caches.match("./index.html");
        if (cached) return cached;
        throw error;
      }
    })());
    return;
  }

  // Serve the installed app shell locally, including fonts, without waiting for a network request.
  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    const cached = await cache.match(request);
    if (cached) return cached;
    const response = await fetch(request);
    if (response.ok) await cache.put(request, response.clone());
    return response;
  })());
});

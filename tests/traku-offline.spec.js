const {test,expect}=require("@playwright/test");
test("Installed Traku opens and retains edits offline",async({page,context})=>{
  await page.goto("/Traku/index.html");
  await page.evaluate(async()=>{await navigator.serviceWorker.ready;});
  await page.waitForFunction(()=>!!navigator.serviceWorker.controller);
  await expect(page.locator("#tw")).toBeVisible();
  await page.evaluate(()=>localStorage.setItem("offline-test-marker","preserve"));
  await context.setOffline(true);
  await page.reload();
  await expect(page.locator("#tw")).toBeVisible();
  expect(await page.evaluate(()=>localStorage.getItem("offline-test-marker"))).toBe("preserve");
  for(const [name,selector] of [["dash","#dash"],["cal","#cal"],["table","#tw"]]){
    await page.evaluate(n=>setPage(n),name);
    await expect(page.locator(selector)).toBeVisible();
  }
  await page.evaluate(()=>localStorage.setItem("offline-test-marker","edited"));
  await page.reload();
  await expect(page.locator("#tw")).toBeVisible();
  expect(await page.evaluate(()=>localStorage.getItem("offline-test-marker"))).toBe("edited");
  const missing=await page.evaluate(async()=>{
    const sw=await (await fetch("./sw.js")).text();
    const cacheName=sw.match(/CACHE_NAME\s*=\s*"([^"]+)"/)?.[1];
    const c=await caches.open(cacheName);
    const paths=["index.html","styles.css","app.js","pwa.js","manifest.json","LOGO.jpeg","fonts/Square.ttf","fonts/Symtext.ttf","fonts/TT Octosquares Trial Bold.ttf","fonts/Digital Play St.ttf","fonts/Pixel Digivolve.otf","fonts/digitalism.ttf","fonts/wwDigital.ttf","fonts/ARCADECLASSIC.TTF","fonts/ELEKTRA_.ttf","assets/icons/add.svg?v=344","assets/icons/calendar.svg?v=344","assets/icons/home.svg?v=344","assets/icons/journal.svg?v=344","assets/icons/organize.svg?v=344","assets/icons/dashboard.svg?v=344","assets/icons/settings.svg?v=344"];
    return (await Promise.all(paths.map(async p=>await c.match(new URL(p,location.href))?null:p))).filter(Boolean);
  });
  expect(missing).toEqual([]);
});

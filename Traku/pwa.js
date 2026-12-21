
if ("serviceWorker" in navigator) {
  const checkAppUpdate = async () => {
    try {
      const response = await fetch("./index.html?traku_check=" + Date.now(), {
        cache: "no-store",
        headers: { "Cache-Control": "no-cache" }
      });
      if (!response.ok) return;
      const page = await response.text();
      const remoteBuild = page.match(/<meta name=["']traku-build["'] content=["']([^"']+)["']/i)?.[1];
      const localBuild = document.querySelector('meta[name="traku-build"]')?.content;
      if (remoteBuild && localBuild && remoteBuild !== localBuild) location.reload();
    } catch (_) {}
  };
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js", { updateViaCache: "none" })
      .then(registration => {
        registration.update();
        window.addEventListener("pageshow", () => { registration.update(); checkAppUpdate(); });
        window.setInterval(checkAppUpdate, 60000);
        document.addEventListener("visibilitychange", () => {
          if (!document.hidden) { registration.update(); checkAppUpdate(); }
        });
      })
      .catch(() => {});
    checkAppUpdate();
  });
}

// Keep the table's scroll viewport above the fixed navigation on iOS.
(() => {
  let frame = 0;
  function measure() {
    frame = 0;
    const table = document.getElementById("tw");
    const bar = document.querySelector(".bar");
    if (!table || !bar || !table.getClientRects().length) return;
    const viewport = window.visualViewport;
    const bottom = Math.min(viewport ? viewport.offsetTop + viewport.height : window.innerHeight, bar.getBoundingClientRect().top);
    const top = table.getBoundingClientRect().top;
    table.style.maxHeight = Math.max(120, Math.floor(bottom - top - 8)) + "px";
  }
  function schedule() { if (!frame) frame = requestAnimationFrame(measure); }
  window.addEventListener("resize", schedule);
  window.visualViewport?.addEventListener("resize", schedule);
  const observer = new MutationObserver(records => {
    if (records.some(r => r.type === "childList" && (r.target.id === "v" || r.target.id === "hst" || r.target.id === "yr"))) schedule();
  });
  observer.observe(document.getElementById("app"), {childList:true, subtree:true});
  const resize = new ResizeObserver(schedule);
  for (const el of document.querySelectorAll(".stk, .bar, #hst")) resize.observe(el);
  schedule();
})();

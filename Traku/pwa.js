
if ("serviceWorker" in navigator) {
  let updateCheckInFlight = false;
  const checkAppUpdate = async () => {
    if (updateCheckInFlight) return;
    updateCheckInFlight = true;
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
    } catch (_) {
    } finally {
      updateCheckInFlight = false;
    }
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

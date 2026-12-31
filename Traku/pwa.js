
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

  const refreshButton = document.querySelector("[data-app-refresh]");
  if (refreshButton) {
    refreshButton.addEventListener("click", async () => {
      refreshButton.disabled = true;
      refreshButton.setAttribute("aria-busy", "true");
      let controllerChanged = false;
      const onControllerChange = () => {
        controllerChanged = true;
        location.reload();
      };
      navigator.serviceWorker.addEventListener("controllerchange", onControllerChange, { once: true });
      try {
        const registration = await navigator.serviceWorker.getRegistration();
        if (registration) {
          await registration.update();
          const worker = registration.installing || registration.waiting;
          if (worker) {
            await Promise.race([
              new Promise(resolve => {
                const finish = () => {
                  if (worker.state === "activated" || worker.state === "redundant") {
                    worker.removeEventListener("statechange", finish);
                    resolve();
                  }
                };
                worker.addEventListener("statechange", finish);
                finish();
              }),
              new Promise(resolve => setTimeout(resolve, 12000))
            ]);
          }
        }
      } catch (_) {
      }
      if (!controllerChanged) location.reload();
    });
  }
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

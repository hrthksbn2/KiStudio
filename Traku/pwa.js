(() => {
  if (!("serviceWorker" in navigator)) return;

  let registration = null;
  let waitingWorker = null;
  let dismissedWorker = null;
  let applyingUpdate = false;
  let reloadStarted = false;
  let updateNotice = null;
  let updateMessage = null;
  let updateButton = null;
  let laterButton = null;

  const isMalay = () => document.documentElement.lang === "ms";

  function buildNotice() {
    if (updateNotice) return;
    updateNotice = document.createElement("section");
    updateNotice.className = "traku-update-notice";
    updateNotice.hidden = true;
    updateNotice.setAttribute("role", "region");
    updateNotice.setAttribute("aria-live", "polite");
    updateNotice.setAttribute("aria-label", "Traku app update");

    const copy = document.createElement("div");
    copy.className = "traku-update-copy";

    const heading = document.createElement("strong");
    heading.className = "traku-update-heading";
    heading.textContent = isMalay() ? "Versi baharu tersedia" : "Update available";

    updateMessage = document.createElement("span");
    updateMessage.className = "traku-update-message";
    updateMessage.textContent = isMalay()
      ? "Kemas kini Traku untuk menggunakan versi terkini."
      : "Update Traku to use the latest version.";

    copy.append(heading, updateMessage);

    const actions = document.createElement("div");
    actions.className = "traku-update-actions";

    laterButton = document.createElement("button");
    laterButton.type = "button";
    laterButton.className = "traku-update-later";
    laterButton.textContent = isMalay() ? "Nanti" : "Later";
    laterButton.addEventListener("click", () => {
      dismissedWorker = waitingWorker;
      hideNotice();
    });

    updateButton = document.createElement("button");
    updateButton.type = "button";
    updateButton.className = "traku-update-now";
    updateButton.textContent = isMalay() ? "Kemas kini" : "Update";
    updateButton.addEventListener("click", activateUpdate);

    actions.append(laterButton, updateButton);
    updateNotice.append(copy, actions);
    document.body.appendChild(updateNotice);
  }

  function hideNotice() {
    if (updateNotice) updateNotice.hidden = true;
  }

  function showNotice(worker) {
    if (!worker || worker.state === "redundant") return;
    waitingWorker = worker;
    if (dismissedWorker === worker || applyingUpdate) return;
    buildNotice();
    updateMessage.textContent = isMalay()
      ? "Kemas kini Traku untuk menggunakan versi terkini."
      : "Update Traku to use the latest version.";
    updateButton.disabled = false;
    laterButton.disabled = false;
    updateNotice.hidden = false;
  }

  function hasUnsavedEditorState() {
    const journalBar = document.getElementById("journalConfirmBar");
    if (journalBar && !journalBar.hidden) return true;
    return Array.from(document.querySelectorAll('[role="dialog"]')).some(dialog =>
      dialog.getClientRects().length > 0
    );
  }

  function activateUpdate() {
    if (!waitingWorker || applyingUpdate) return;

    if (hasUnsavedEditorState()) {
      updateMessage.textContent = isMalay()
        ? "Simpan atau tutup panel yang sedang dibuka sebelum mengemas kini."
        : "Save or close the open panel before updating.";
      return;
    }

    applyingUpdate = true;
    updateButton.disabled = true;
    laterButton.disabled = true;
    updateMessage.textContent = isMalay()
      ? "Sedang menyediakan kemas kini…"
      : "Preparing update…";

    const worker = waitingWorker;
    const timeout = window.setTimeout(() => {
      if (reloadStarted) return;
      if (worker.state !== "activated") {
        applyingUpdate = false;
        updateButton.disabled = false;
        laterButton.disabled = false;
        updateMessage.textContent = isMalay()
          ? "Kemas kini belum selesai. Sila cuba lagi."
          : "The update is not ready yet. Please try again.";
      }
    }, 20000);

    const onStateChange = () => {
      if (worker.state === "activated" && navigator.serviceWorker.controller) {
        window.clearTimeout(timeout);
        reloadOnce();
      } else if (worker.state === "redundant") {
        window.clearTimeout(timeout);
        applyingUpdate = false;
        updateButton.disabled = false;
        laterButton.disabled = false;
        updateMessage.textContent = isMalay()
          ? "Kemas kini gagal disediakan. Aplikasi masih berjalan."
          : "The update could not be installed. Traku is still running.";
      }
    };
    worker.addEventListener("statechange", onStateChange);
    navigator.serviceWorker.addEventListener("controllerchange", () => {
      window.clearTimeout(timeout);
      reloadOnce();
    }, { once: true });

    worker.postMessage({ type: "TRAKU_ACTIVATE_UPDATE" });
  }

  function reloadOnce() {
    if (reloadStarted) return;
    reloadStarted = true;
    location.reload();
  }

  async function checkForUpdate() {
    if (!registration) return;
    try {
      await registration.update();
      if (registration.waiting) showNotice(registration.waiting);
    } catch (_) {
      // Offline or temporarily unavailable: keep the installed version running.
    }
  }

  function watchRegistration(reg) {
    registration = reg;
    if (registration.waiting) showNotice(registration.waiting);

    registration.addEventListener("updatefound", () => {
      const installing = registration.installing;
      if (!installing) return;
      installing.addEventListener("statechange", () => {
        if (installing.state === "installed" && navigator.serviceWorker.controller) {
          if (registration.waiting) showNotice(registration.waiting);
        }
      });
    });

    checkForUpdate();
    window.addEventListener("pageshow", checkForUpdate);
    window.setInterval(checkForUpdate, 60000);
    document.addEventListener("visibilitychange", () => {
      if (!document.hidden) checkForUpdate();
    });
  }

  const refreshButton = document.querySelector("[data-app-refresh]");
  if (refreshButton) {
    refreshButton.addEventListener("click", async () => {
      refreshButton.disabled = true;
      refreshButton.setAttribute("aria-busy", "true");
      dismissedWorker = null;
      await checkForUpdate();
      if (registration && registration.waiting) {
        showNotice(registration.waiting);
      } else if (!registration || !registration.installing) {
        // Preserve the existing header refresh action when no update is being installed.
        location.reload();
      }
      refreshButton.disabled = false;
      refreshButton.removeAttribute("aria-busy");
    });
  }

  window.addEventListener("load", async () => {
    try {
      const reg = await navigator.serviceWorker.register("./sw.js", {
        updateViaCache: "none"
      });
      watchRegistration(reg);
    } catch (_) {
      // The offline app remains usable if registration cannot be refreshed.
    }
  });
})();

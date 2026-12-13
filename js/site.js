// Game Assistant — gameassistant.co.uk

// Set this to the app's App Store URL once it's live. Every "Coming soon" pill
// on the site then becomes Apple's official badge (img/app-store-badge.svg,
// downloaded unmodified from Apple's marketing tools) linking here.
const APP_STORE_URL = "";

// GTA 6 launch. The countdown flips to "It's out." by date, no redeploy needed.
const LAUNCH_AT = Date.parse("2026-11-19T00:00:00Z");

(function () {
  const pad = (n) => String(n).padStart(2, "0");

  // App Store badge swap
  if (APP_STORE_URL) {
    document.querySelectorAll("[data-store]").forEach((el) => {
      const a = document.createElement("a");
      a.className = "store-live";
      a.href = APP_STORE_URL;
      a.innerHTML = '<img src="/img/app-store-badge.svg" alt="Download on the App Store" width="144" height="48">';
      el.replaceWith(a);
    });
  }

  // Countdowns: [data-countdown] blocks with [data-unit="d|h|m|s"] children
  const blocks = document.querySelectorAll("[data-countdown]");
  if (!blocks.length) return;

  function tick() {
    const left = Math.max(0, LAUNCH_AT - Date.now());
    const s = Math.floor(left / 1000);
    const parts = {
      d: Math.floor(s / 86400),
      h: pad(Math.floor((s % 86400) / 3600)),
      m: pad(Math.floor((s % 3600) / 60)),
      s: pad(s % 60),
    };
    blocks.forEach((b) => {
      b.querySelectorAll("[data-unit]").forEach((u) => {
        const v = String(parts[u.dataset.unit]);
        if (u.textContent !== v) u.textContent = v;
      });
      b.classList.toggle("launched", left === 0);
    });
    if (left === 0) {
      document.documentElement.classList.add("launched");
      return;
    }
    setTimeout(tick, 1000 - (Date.now() % 1000));
  }
  tick();
})();

// Hairline under the nav once the page scrolls
(function () {
  const nav = document.querySelector(".nav");
  if (!nav) return;
  const set = () => nav.classList.toggle("scrolled", window.scrollY > 4);
  requestAnimationFrame(set);
  window.addEventListener("scroll", () => requestAnimationFrame(set), { passive: true });
})();

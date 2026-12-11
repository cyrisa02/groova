/* ============================================================
   cookies.js — bannière RGPD + chargement conditionnel
   ============================================================ */
const STORAGE_KEY = "groova_consent_v1";

function loadAnalytics() {
  if (document.getElementById("analytics-script")) return;
  const s = document.createElement("script");
  s.id = "analytics-script";
  s.defer = true;
  s.dataset.domain = "groovagency.netlify.app";
  s.src = "https://plausible.io/js/script.js";
  document.head.appendChild(s);
}

function loadMarketing() {
  // Pixels réseaux sociaux — à activer si besoin
}

function applyConsent({ analytics, marketing }) {
  if (analytics) loadAnalytics();
  if (marketing) loadMarketing();
}

function saveConsent(consent, banner) {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ ...consent, ts: Date.now() }),
    );
  } catch {
    /* storage indisponible (mode privé) */
  }
  applyConsent(consent);
  hideBanner(banner);
}

function showBanner(banner) {
  banner.hidden = false;
  requestAnimationFrame(() => {
    banner.dataset.visible = "true";
  });
}

function hideBanner(banner) {
  banner.dataset.visible = "false";
  setTimeout(() => {
    banner.hidden = true;
  }, 450);
}

export function initCookies() {
  const banner = document.getElementById("cookieBanner");
  if (!banner) return;

  let saved = null;
  try {
    saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
  } catch {
    saved = null;
  }

  if (!saved) {
    showBanner(banner);
  } else {
    applyConsent(saved);
  }

  banner.addEventListener("click", (e) => {
    const action = e.target.closest("[data-cookie]")?.dataset.cookie;
    if (!action) return;

    if (action === "accept") {
      saveConsent({ analytics: true, marketing: true }, banner);
    } else if (action === "refuse") {
      saveConsent({ analytics: false, marketing: false }, banner);
    } else if (action === "custom") {
      // MVP : version simplifiée. À terme, ouvrir une modale granulaire.
      const analytics = window.confirm(
        "Autoriser les cookies de mesure d’audience (Plausible, sans cookie tiers) ?",
      );
      saveConsent({ analytics, marketing: false }, banner);
    }
  });

  document.querySelectorAll("[data-cookie-reopen]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      showBanner(banner);
    });
  });
}

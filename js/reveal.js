/* ============================================================
   reveal.js — fallback IntersectionObserver pour .reveal
   (uniquement si animation-timeline non supporté)
   ============================================================ */
export function initReveal() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  if (CSS.supports("animation-timeline: view()")) return; // CSS gère

  const els = document.querySelectorAll(".reveal");
  if (!els.length || !("IntersectionObserver" in window)) return;

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.dataset.visible = "true";
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
  );

  els.forEach((el) => {
    el.dataset.observed = "true";
    io.observe(el);
  });
}

/* ============================================================
   cta-sticky.js — CTA sticky mobile après le Hero
   ============================================================ */
export function initStickyCta() {
  if (window.matchMedia("(min-width: 881px)").matches) return;

  const heroCta = document.querySelector('[data-cta="primary"]');
  const hero = document.querySelector(".hero");
  if (!heroCta || !hero) return;

  const sticky = document.createElement("a");
  sticky.href = heroCta.getAttribute("href");
  sticky.className = "btn cta-sticky";
  sticky.textContent = "Diagnostic Instagram offert";
  sticky.setAttribute("aria-hidden", "true");
  sticky.setAttribute("tabindex", "-1");
  document.body.appendChild(sticky);

  const io = new IntersectionObserver(
    ([entry]) => {
      const visible = !entry.isIntersecting;
      sticky.dataset.visible = String(visible);
      sticky.setAttribute("aria-hidden", String(!visible));
      sticky.setAttribute("tabindex", visible ? "0" : "-1");
    },
    { rootMargin: "-10% 0px 0px 0px" },
  );

  io.observe(heroCta);
}

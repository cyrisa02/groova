/* ============================================================
   notice.js — bannière MVP qui disparaît au scroll bas
   ============================================================ */
export function initNotice() {
  const notice = document.getElementById("mvpNotice");
  if (!notice) return;

  let lastY = window.scrollY;
  let ticking = false;

  const onScroll = () => {
    const y = window.scrollY;
    if (y > 80 && y > lastY) {
      notice.dataset.hidden = "true";
    } else if (y < 40) {
      notice.dataset.hidden = "false";
    }
    lastY = y;
    ticking = false;
  };

  window.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        window.requestAnimationFrame(onScroll);
        ticking = true;
      }
    },
    { passive: true },
  );
}

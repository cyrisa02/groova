/* ============================================================
   main.js — point d'entrée ES module
   ============================================================ */
import { initNotice } from "./notice.js";
import { initNav } from "./nav.js";
import { initReveal } from "./reveal.js";
import { initCounters } from "./counters.js";
import { initStickyCta } from "./cta-sticky.js";
import { initForm } from "./form.js";
import { initCookies } from "./cookies.js";

const onReady = (fn) => {
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", fn, { once: true });
  } else {
    fn();
  }
};

onReady(() => {
  initNotice();
  initNav();
  initReveal();
  initCounters();
  initStickyCta();
  initForm();
  initCookies();
});

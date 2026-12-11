/* ============================================================
   form.js — validation temps réel + honeypot + feedback
   ============================================================ */
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const validators = {
  name: (v) => {
    const t = v.trim();
    if (t.length < 2) return "Veuillez saisir votre nom complet.";
    if (t.length > 100) return "Nom trop long (100 caractères maximum).";
    return true;
  },
  email: (v) => {
    const t = v.trim();
    if (!t) return "Veuillez saisir votre adresse email.";
    if (!EMAIL_RE.test(t)) return "Veuillez saisir une adresse email valide.";
    return true;
  },
};

function setFieldState(input, error) {
  const field = input.closest(".field");
  if (!field) return;
  const errEl = field.querySelector(".field__error");

  if (error) {
    field.dataset.invalid = "true";
    input.setAttribute("aria-invalid", "true");
    if (errEl) errEl.textContent = error;
  } else {
    delete field.dataset.invalid;
    input.removeAttribute("aria-invalid");
    if (errEl) errEl.textContent = "";
  }
}

export function initForm() {
  const form = document.getElementById("contactForm");
  if (!form) return;

  const submitBtn = form.querySelector('button[type="submit"]');
  const label = submitBtn?.querySelector(".btn__label");
  const success = document.getElementById("formSuccess");

  form.querySelectorAll("input[required]").forEach((input) => {
    const validate = () => {
      const fn = validators[input.name];
      if (!fn) return true;
      const result = fn(input.value);
      setFieldState(input, result === true ? "" : result);
      return result === true;
    };

    input.addEventListener("blur", validate);

    input.addEventListener("input", () => {
      if (input.closest(".field")?.dataset.invalid === "true") {
        const fn = validators[input.name];
        if (fn && fn(input.value) === true) {
          setFieldState(input, "");
        }
      }
    });
  });

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    // Honeypot
    if (form.elements.website?.value) {
      return; // bot détecté, on ignore silencieusement
    }

    // Validation complète
    let firstInvalid = null;
    form.querySelectorAll("input[required]").forEach((input) => {
      const fn = validators[input.name];
      if (!fn) return;
      const result = fn(input.value);
      setFieldState(input, result === true ? "" : result);
      if (result !== true && !firstInvalid) firstInvalid = input;
    });

    if (firstInvalid) {
      firstInvalid.focus();
      return;
    }

    // État "envoi"
    submitBtn.disabled = true;
    if (label) {
      label.innerHTML =
        '<span class="btn__spinner" aria-hidden="true"></span> Envoi en cours…';
    }

    try {
      // MVP : endpoint statique à brancher (Formspree, Netlify Forms, etc.)
      // Exemple : await fetch('https://formspree.io/f/xxxxxxx', { method:'POST', body: new FormData(form) });
      await new Promise((r) => setTimeout(r, 900));

      form.reset();
      form.querySelectorAll(".field").forEach((f) => {
        delete f.dataset.invalid;
      });
      if (success) success.dataset.visible = "true";
      success?.scrollIntoView({ behavior: "smooth", block: "center" });
    } catch {
      const err = document.createElement("p");
      err.setAttribute("role", "alert");
      err.style.cssText =
        "color:var(--color-error);font-size:var(--fs-sm);font-weight:500;";
      err.textContent =
        "Une erreur réseau s'est produite. Réessayez ou écrivez à groova.agence@gmail.com.";
      form.prepend(err);
    } finally {
      submitBtn.disabled = false;
      if (label) label.textContent = "Recevoir mon diagnostic gratuit";
    }
  });
}

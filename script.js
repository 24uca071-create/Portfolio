// Keep the mobile menu accessible and dismiss it when a section is selected.
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

function closeMenu() {
  if (!menuToggle || !navLinks) return;
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open navigation menu");
  navLinks.classList.remove("is-open");
}

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Open navigation menu" : "Close navigation menu");
    navLinks.classList.toggle("is-open", !isOpen);
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });
}

// Reveal sections as they enter the viewport; show them immediately without observer support.
const revealItems = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach((item) => revealObserver.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
}

const currentYear = document.querySelector("#current-year");
if (currentYear) currentYear.textContent = String(new Date().getFullYear());

// Validate the contact details before composing an email in the visitor's mail app.
const contactForm = document.querySelector("#contact-form");
if (contactForm) {
  const fields = {
    name: {
      input: contactForm.querySelector("#name"),
      error: contactForm.querySelector("#name-error"),
      validate: (value) => value.trim().length >= 2 ? "" : "Please enter your name (at least 2 characters).",
    },
    email: {
      input: contactForm.querySelector("#email"),
      error: contactForm.querySelector("#email-error"),
      validate: (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim()) ? "" : "Please enter a valid email address.",
    },
    message: {
      input: contactForm.querySelector("#message"),
      error: contactForm.querySelector("#message-error"),
      validate: (value) => value.trim().length >= 10 ? "" : "Please write a message of at least 10 characters.",
    },
  };
  const formStatus = contactForm.querySelector("#form-status");

  Object.values(fields).forEach(({ input, error, validate }) => {
    input.addEventListener("input", () => {
      const message = validate(input.value);
      input.setAttribute("aria-invalid", String(Boolean(message)));
      error.textContent = message;
    });
  });

  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    let isValid = true;

    Object.values(fields).forEach(({ input, error, validate }) => {
      const message = validate(input.value);
      input.setAttribute("aria-invalid", String(Boolean(message)));
      error.textContent = message;
      if (message) isValid = false;
    });

    if (!isValid) {
      formStatus.textContent = "Please correct the highlighted fields and try again.";
      formStatus.classList.remove("success");
      contactForm.querySelector('[aria-invalid="true"]').focus();
      return;
    }

    const subject = `Portfolio message from ${fields.name.input.value.trim()}`;
    const body = [
      `From: ${fields.name.input.value.trim()}`,
      `Email: ${fields.email.input.value.trim()}`,
      "",
      fields.message.input.value.trim(),
    ].join("\n");
    const mailto = `mailto:Kodeshwarimurugan2@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    formStatus.textContent = "Opening your email application with the message filled in.";
    formStatus.classList.add("success");
    window.location.href = mailto;
  });
}

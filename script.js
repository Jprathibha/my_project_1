/* ==========================================================================
   Personal Portfolio — Interactive Behaviors
   ========================================================================== */

const PROJECT_DETAILS = {
  northstar: {
    title: "Northstar Analytics",
    category: "Web App",
    year: "2026",
    summary:
      "A lightweight revenue and customer retention dashboard designed for small SaaS teams who want fast answers without heavyweight BI setup.",
    highlights: [
      "Built responsive CSS Grid layouts that stay legible from phones to ultrawide monitors.",
      "Implemented keyboard shortcuts (/, Escape, arrow keys) for rapid metric filtering.",
      "Cut initial bundle size by 48% with lazy-loaded views and zero unnecessary dependencies."
    ],
    stack: ["JavaScript", "CSS Grid", "SVG Charts", "REST API"],
    repoUrl: "https://github.com/Jprathibha"
  },
  looma: {
    title: "Looma Design System",
    category: "Design",
    year: "2025",
    summary:
      "A multi-brand design token architecture and accessible component specification shared across four customer-facing products.",
    highlights: [
      "Defined semantic color, spacing, and typography tokens with automatic dark mode parity.",
      "Documented WCAG AA focus states, keyboard patterns, and reduced-motion behavior.",
      "Reduced UI inconsistency bugs across feature squads by standardizing core primitives."
    ],
    stack: ["Figma", "CSS Custom Properties", "ARIA", "Storybook"],
    repoUrl: "https://github.com/Jprathibha"
  },
  focuskeep: {
    title: "FocusKeep",
    category: "Open Source",
    year: "2025",
    summary:
      "A tiny, zero-dependency JavaScript utility for reliable modal focus trapping, background scroll lock, and Escape-key restoration.",
    highlights: [
      "Handles dynamic DOM updates, nested dialogs, and Shadow DOM focusable elements.",
      "Ships under 1.2 kB gzipped with full TypeScript definitions and unit tests.",
      "Adopted by multiple open-source component kits for lightweight accessibility."
    ],
    stack: ["TypeScript", "DOM APIs", "Vitest", "npm"],
    repoUrl: "https://github.com/Jprathibha"
  },
  daybook: {
    title: "Daybook Journal",
    category: "Web App",
    year: "2025",
    summary:
      "An offline-first daily planner and markdown notebook that stores entries locally in IndexedDB with zero sign-up required.",
    highlights: [
      "Instant read/write performance with local IndexedDB persistence and JSON backup export.",
      "Distraction-free writing mode with automatic daily templates and full-text search.",
      "Installable progressive web app with crisp print stylesheets."
    ],
    stack: ["HTML5", "IndexedDB", "Service Workers", "Vanilla JS"],
    repoUrl: "https://github.com/Jprathibha"
  },
  typescale: {
    title: "TypeScale Studio",
    category: "Design",
    year: "2024",
    summary:
      "An interactive fluid typography calculator that previews modular heading scales across breakpoints and outputs clean CSS clamp() rules.",
    highlights: [
      "Real-time viewport slider comparing mobile and desktop rhythm side by side.",
      "One-click copy for CSS custom properties and Tailwind configuration snippets.",
      "Includes contrast ratio previews for heading and body font pairings."
    ],
    stack: ["CSS Clamp", "Vanilla JS", "Fluid Typography"],
    repoUrl: "https://github.com/Jprathibha"
  },
  gridbench: {
    title: "GridBench CLI",
    category: "Open Source",
    year: "2024",
    summary:
      "A fast command-line checker that scans static HTML and CSS projects for missing alt text, low-contrast tokens, and oversized assets.",
    highlights: [
      "Outputs clear, color-coded terminal summaries suitable for local dev or CI checks.",
      "Supports custom budgets and ignore rules via a single JSON config file.",
      "Helps small teams catch common accessibility and performance regressions early."
    ],
    stack: ["Node.js", "CLI", "HTML Parser", "CI/CD"],
    repoUrl: "https://github.com/Jprathibha"
  }
};

document.addEventListener("DOMContentLoaded", () => {
  initYear();
  initThemeToggle();
  initMobileNav();
  initScrollSpy();
  initRevealAnimations();
  initProjectFilters();
  initProjectModal();
  initContactForm();
});

function initYear() {
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
}

function initThemeToggle() {
  const toggleBtn = document.getElementById("theme-toggle");
  if (!toggleBtn) return;

  const syncAria = () => {
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    toggleBtn.setAttribute(
      "aria-label",
      isDark ? "Switch to light theme" : "Switch to dark theme"
    );
  };

  syncAria();

  toggleBtn.addEventListener("click", () => {
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    if (isDark) {
      document.documentElement.removeAttribute("data-theme");
      try {
        localStorage.setItem("portfolio-theme", "light");
      } catch {}
    } else {
      document.documentElement.setAttribute("data-theme", "dark");
      try {
        localStorage.setItem("portfolio-theme", "dark");
      } catch {}
    }
    syncAria();
  });
}

function initMobileNav() {
  const menuToggle = document.getElementById("menu-toggle");
  const nav = document.getElementById("site-nav");
  if (!menuToggle || !nav) return;

  const closeMenu = () => {
    nav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation menu");
  };

  menuToggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute(
      "aria-label",
      isOpen ? "Close navigation menu" : "Open navigation menu"
    );
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && nav.classList.contains("open")) {
      closeMenu();
      menuToggle.focus();
    }
  });
}

function initScrollSpy() {
  const sections = Array.from(document.querySelectorAll("main section[id]"));
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));
  if (!sections.length || !navLinks.length) return;

  const setActive = (id) => {
    navLinks.forEach((link) => {
      const matches = link.getAttribute("href") === `#${id}`;
      link.classList.toggle("active", matches);
    });
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActive(entry.target.id);
        }
      });
    },
    { rootMargin: "-40% 0px -50% 0px", threshold: 0 }
  );

  sections.forEach((section) => observer.observe(section));
}

function initRevealAnimations() {
  const elements = document.querySelectorAll(".reveal");
  if (!elements.length) return;

  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReduced || !("IntersectionObserver" in window)) {
    elements.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -24px 0px" }
  );

  elements.forEach((el) => observer.observe(el));
}

function initProjectFilters() {
  const filterButtons = document.querySelectorAll(".filter-btn");
  const cards = document.querySelectorAll(".project-card");
  if (!filterButtons.length || !cards.length) return;

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;

      filterButtons.forEach((b) => b.classList.toggle("active", b === btn));

      cards.forEach((card) => {
        const shouldShow = filter === "all" || card.dataset.category === filter;
        card.hidden = !shouldShow;
      });
    });
  });
}

function initProjectModal() {
  const modal = document.getElementById("project-modal");
  const closeBtn = document.getElementById("modal-close");
  const inquireBtn = document.getElementById("modal-inquire");
  const triggerButtons = document.querySelectorAll(".project-open");

  if (!modal || !triggerButtons.length) return;

  const categoryEl = document.getElementById("modal-category");
  const yearEl = document.getElementById("modal-year");
  const titleEl = document.getElementById("modal-title");
  const summaryEl = document.getElementById("modal-summary");
  const highlightsEl = document.getElementById("modal-highlights");
  const stackEl = document.getElementById("modal-stack");
  const repoLink = document.getElementById("modal-link");

  const openProject = (key) => {
    const data = PROJECT_DETAILS[key];
    if (!data) return;

    categoryEl.textContent = data.category;
    yearEl.textContent = data.year;
    titleEl.textContent = data.title;
    summaryEl.textContent = data.summary;
    repoLink.href = data.repoUrl;

    highlightsEl.innerHTML = "";
    data.highlights.forEach((item) => {
      const li = document.createElement("li");
      li.textContent = item;
      highlightsEl.appendChild(li);
    });

    stackEl.innerHTML = "";
    data.stack.forEach((tech) => {
      const span = document.createElement("span");
      span.className = "tag-pill";
      span.textContent = tech;
      stackEl.appendChild(span);
    });

    if (typeof modal.showModal === "function") {
      modal.showModal();
    } else {
      modal.setAttribute("open", "");
    }
  };

  const closeModal = () => {
    if (typeof modal.close === "function") {
      modal.close();
    } else {
      modal.removeAttribute("open");
    }
  };

  triggerButtons.forEach((btn) => {
    btn.addEventListener("click", () => openProject(btn.dataset.project));
  });

  if (closeBtn) closeBtn.addEventListener("click", closeModal);
  if (inquireBtn) {
    inquireBtn.addEventListener("click", () => {
      closeModal();
      const subjectInput = document.getElementById("subject");
      if (subjectInput && titleEl.textContent) {
        subjectInput.value = `Project inquiry (like ${titleEl.textContent})`;
      }
    });
  }

  modal.addEventListener("click", (event) => {
    if (event.target === modal) {
      closeModal();
    }
  });
}

function initContactForm() {
  const form = document.getElementById("contact-form");
  if (!form) return;

  const nameInput = document.getElementById("name");
  const emailInput = document.getElementById("email");
  const messageInput = document.getElementById("message");
  const statusEl = document.getElementById("form-status");
  const submitBtn = document.getElementById("submit-btn");

  const setError = (input, errorId, message) => {
    const errorEl = document.getElementById(errorId);
    if (errorEl) errorEl.textContent = message;
    input.setAttribute("aria-invalid", message ? "true" : "false");
  };

  const validate = () => {
    let valid = true;
    const nameVal = nameInput.value.trim();
    const emailVal = emailInput.value.trim();
    const messageVal = messageInput.value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (nameVal.length < 2) {
      setError(nameInput, "name-error", "Please enter your name.");
      valid = false;
    } else {
      setError(nameInput, "name-error", "");
    }

    if (!emailPattern.test(emailVal)) {
      setError(emailInput, "email-error", "Please enter a valid email address.");
      valid = false;
    } else {
      setError(emailInput, "email-error", "");
    }

    if (messageVal.length < 10) {
      setError(
        messageInput,
        "message-error",
        "Please write a short message (at least 10 characters)."
      );
      valid = false;
    } else {
      setError(messageInput, "message-error", "");
    }

    return valid;
  };

  [nameInput, emailInput, messageInput].forEach((field) => {
    field.addEventListener("input", () => {
      if (field.getAttribute("aria-invalid") === "true") {
        validate();
      }
      if (!statusEl.hidden) {
        statusEl.hidden = true;
      }
    });
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    statusEl.hidden = true;

    if (!validate()) {
      const firstInvalid = form.querySelector('[aria-invalid="true"]');
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    const senderName = nameInput.value.trim();
    const originalLabel = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.textContent = "Sending...";

    window.setTimeout(() => {
      form.reset();
      [nameInput, emailInput, messageInput].forEach((field) =>
        field.removeAttribute("aria-invalid")
      );
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalLabel;
      statusEl.textContent = `Thanks, ${senderName}! Your message passed validation and is ready to send (connect a form endpoint like Formspree or your backend to deliver emails).`;
      statusEl.hidden = false;
    }, 500);
  });
}

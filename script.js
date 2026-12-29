/* ==========================================================================
   Personal Portfolio — Interactive Behaviors
   ========================================================================== */

const PROJECT_DETAILS = {
  giftora: {
    title: "Giftora – Custom Gift Box Marketplace",
    category: "Web App",
    year: "CO2060",
    summary:
      "A scalable multi-vendor marketplace built with React, Node.js, and MySQL/MongoDB where users mix products from different sellers to create custom gift boxes, including personalization and vendor management.",
    highlights: [
      "Supports multi-vendor catalogs where customers combine items from different sellers into a single custom gift box.",
      "Includes gift box personalization options alongside dedicated vendor management workflows.",
      "Built as a scalable full-stack web application using React, Node.js, and MySQL/MongoDB."
    ],
    stack: ["React", "Node.js", "MySQL", "MongoDB"],
    repoUrl: "https://github.com/cepdnaclk/e23-co2060-GiftBox-Customization-Marketplace"
  },
  "forensic-db": {
    title: "Forensic Medical Database System",
    category: "Web App",
    year: "3NF · 27 Tables",
    summary:
      "A complete 3NF relational database schema with 27 tables, ER/EER diagrams, SQL implementation scripts, and technical documentation.",
    highlights: [
      "Normalized to Third Normal Form (3NF) across 27 interconnected relational tables.",
      "Modeled with detailed Entity-Relationship (ER) and Enhanced ER (EER) diagrams.",
      "Includes SQL implementation scripts accompanied by technical documentation."
    ],
    stack: ["SQL", "Relational Modeling", "3NF", "ER / EER Diagrams"],
    repoUrl: ""
  },
  "study-platform": {
    title: "Multilingual AI Study Platform Proposal",
    category: "Design",
    year: "Proposal",
    summary:
      "A project proposal for a trilingual (Sinhala, Tamil, English) AI study assistant for G.C.E. Advanced Level students in Sri Lanka to manage schedules, track exam countdowns, and generate quizzes and short notes.",
    highlights: [
      "Designed for trilingual accessibility in Sinhala, Tamil, and English.",
      "Tailored to G.C.E. Advanced Level students in Sri Lanka with study schedules and exam countdown tracking.",
      "Outlines AI-assisted workflows for generating quizzes and concise short notes."
    ],
    stack: ["Product Proposal", "AI Study Assistant", "Trilingual UX", "EdTech"],
    repoUrl: ""
  },
  "open-source": {
    title: "Open Source Contribution",
    category: "Open Source",
    year: "GitHub",
    summary:
      "Contributed to the first-contributions repository on GitHub as part of open-source workflow practice.",
    highlights: [
      "Practiced the standard fork, branch, commit, push, and pull request workflow.",
      "Collaborated on the first-contributions open-source repository on GitHub."
    ],
    stack: ["Git", "GitHub", "Pull Requests", "Open Source"],
    repoUrl: "https://github.com/Jprathibha"
  },
  portfolio: {
    title: "Personal Portfolio Website",
    category: "Web App",
    year: "GitHub Pages",
    summary:
      "A responsive, modern portfolio built with semantic HTML, CSS custom properties (light/dark theme), and vanilla JavaScript, hosted on GitHub Pages.",
    highlights: [
      "Implements light and dark theming using CSS custom properties with saved preference.",
      "Features interactive project category filtering, accessible detail modals, and responsive navigation.",
      "Built with semantic HTML and vanilla JavaScript with zero frameworks, hosted on GitHub Pages."
    ],
    stack: ["Semantic HTML", "CSS Custom Properties", "Vanilla JavaScript", "GitHub Pages"],
    repoUrl: "https://github.com/Jprathibha/my_project_1"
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
      } catch { }
    } else {
      document.documentElement.setAttribute("data-theme", "dark");
      try {
        localStorage.setItem("portfolio-theme", "dark");
      } catch { }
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
    if (data.repoUrl) {
      repoLink.href = data.repoUrl;
      repoLink.hidden = false;
      repoLink.style.display = "";
    } else {
      repoLink.removeAttribute("href");
      repoLink.hidden = true;
      repoLink.style.display = "none";
    }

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

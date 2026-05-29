(() => {
  const navToggle = document.querySelector(".nav-toggle");
  const siteNav = document.querySelector(".site-nav");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const yearEl = document.getElementById("copy-year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  if (navToggle && siteNav) {
    navToggle.addEventListener("click", () => {
      const open = siteNav.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(open));
    });
    siteNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        siteNav.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // ── Contact form → email routing (mailto, no backend) ─────────
  const contactForm = document.querySelector(".contact-form");
  const sendButton = contactForm && contactForm.querySelector(".form-button");
  if (contactForm && sendButton) {
    const RECIPIENT = "Choendal4@gmail.com";
    const formNote = contactForm.querySelector(".form-note");
    const defaultNote = formNote ? formNote.textContent : "";

    sendButton.addEventListener("click", () => {
      const data = new FormData(contactForm);
      const name = String(data.get("name") || "").trim();
      const email = String(data.get("email") || "").trim();
      const treatment = String(data.get("treatment") || "").trim();
      const message = String(data.get("message") || "").trim();

      const subject = "Consultation request" + (name ? " — " + name : "");
      const body = [
        "Name: " + (name || "—"),
        "Email: " + (email || "—"),
        "Treatment interest: " + (treatment || "—"),
        "",
        "Message:",
        message || "—",
      ].join("\n");

      window.location.href =
        "mailto:" + RECIPIENT +
        "?subject=" + encodeURIComponent(subject) +
        "&body=" + encodeURIComponent(body);

      if (formNote) {
        formNote.textContent =
          "Opening your email app to send this request to the practice…";
        window.setTimeout(() => {
          formNote.textContent = defaultNote;
        }, 8000);
      }
    });
  }

  const animate = () => {
    document.documentElement.classList.add("reveal-ready");
    if (!window.gsap) return;
    const { gsap } = window;
    if (window.ScrollTrigger) gsap.registerPlugin(window.ScrollTrigger);

    // ── Page-load: topbar, then hero copy, then portrait ───────────
    gsap.from(".topbar .brand, .site-nav, .topbar .nav-cta", {
      opacity: 0,
      y: -10,
      duration: 0.7,
      ease: "power2.out",
      stagger: 0.06,
    });

    gsap.from('[data-reveal="hero"].hero-copy > *', {
      opacity: 0,
      y: 30,
      duration: 0.95,
      ease: "power3.out",
      stagger: 0.09,
      delay: 0.15,
    });

    gsap.from(".hero-portrait", {
      opacity: 0,
      x: 36,
      scale: 0.98,
      duration: 1.1,
      ease: "power3.out",
      delay: 0.2,
    });

    gsap.from(".portrait-plate", {
      opacity: 0,
      y: 18,
      duration: 0.9,
      ease: "power3.out",
      delay: 0.9,
    });

    gsap.from(".portrait-corner", {
      opacity: 0,
      scale: 0.4,
      duration: 0.6,
      ease: "back.out(1.8)",
      stagger: 0.06,
      delay: 0.6,
    });

    // ── Hero section marker quietly drifts in ─────────────────────
    gsap.from(".hero .section-marker > *", {
      opacity: 0,
      y: -10,
      duration: 0.7,
      ease: "power2.out",
      stagger: 0.08,
      delay: 0.05,
    });

    // Watermark idle breathing
    if (!reduceMotion) {
      gsap.to(".watermark", {
        opacity: 0.22,
        duration: 6.5,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    }

    // ── Scroll-revealed blocks ────────────────────────────────────
    const revealOnce = (selector, vars = {}) => {
      document.querySelectorAll(selector).forEach((el) => {
        gsap.from(el, {
          opacity: 0,
          y: 28,
          duration: 0.9,
          ease: "power3.out",
          ...vars,
          scrollTrigger: reduceMotion
            ? undefined
            : { trigger: el, start: "top 84%", once: true },
        });
      });
    };

    revealOnce(".rule-band");
    document.querySelectorAll(".signal-strip article").forEach((el, i) => {
      gsap.from(el, {
        opacity: 0,
        y: 22,
        duration: 0.8,
        ease: "power2.out",
        delay: i * 0.08,
        scrollTrigger: reduceMotion
          ? undefined
          : { trigger: ".signal-strip", start: "top 82%", once: true },
      });
    });

    document.querySelectorAll(".specimen").forEach((el, i) => {
      gsap.from(el, {
        opacity: 0,
        y: 30,
        duration: 0.9,
        ease: "power3.out",
        delay: i * 0.1,
        scrollTrigger: reduceMotion
          ? undefined
          : { trigger: ".specimen-grid", start: "top 80%", once: true },
      });
    });

    revealOnce(".section-heading");
    revealOnce(".about-photo");
    revealOnce(".about-copy");
    revealOnce(".experience-panel");
    revealOnce(".contact-copy");
    revealOnce(".contact-form");

    document.querySelectorAll(".credential-list li").forEach((el, i) => {
      gsap.from(el, {
        opacity: 0,
        x: -16,
        duration: 0.7,
        ease: "power2.out",
        delay: i * 0.08,
        scrollTrigger: reduceMotion
          ? undefined
          : { trigger: ".credential-list", start: "top 84%", once: true },
      });
    });

    document.querySelectorAll(".stepper li").forEach((el, i) => {
      gsap.from(el, {
        opacity: 0,
        y: 30,
        duration: 0.85,
        ease: "power3.out",
        delay: i * 0.12,
        scrollTrigger: reduceMotion
          ? undefined
          : { trigger: ".stepper", start: "top 80%", once: true },
      });
    });

    document.querySelectorAll(".voice").forEach((el, i) => {
      gsap.from(el, {
        opacity: 0,
        y: 24,
        duration: 0.85,
        ease: "power2.out",
        delay: i * 0.1,
        scrollTrigger: reduceMotion
          ? undefined
          : { trigger: ".voice-grid", start: "top 82%", once: true },
      });
    });
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", animate, { once: true });
  } else {
    animate();
  }
})();

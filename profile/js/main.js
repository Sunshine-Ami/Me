(function () {
  const sections = document.querySelectorAll(".section");
  const navItems = document.querySelectorAll(".nav-item");
  const heroTrigger = document.querySelector(".hero-trigger");
  const heroNav = document.querySelector(".hero-nav");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );

  sections.forEach((section) => observer.observe(section));

  navItems.forEach((link) => {
    link.addEventListener("click", (e) => {
      const target = document.querySelector(link.getAttribute("href"));
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });

  if (heroTrigger && heroNav) {
    heroTrigger.addEventListener("mouseenter", () => {
      heroNav.setAttribute("aria-hidden", "false");
    });
    heroTrigger.addEventListener("mouseleave", () => {
      heroNav.setAttribute("aria-hidden", "true");
    });
  }

  initCursor();
})();

function initCursor() {
  const canUseCustomCursor = window.matchMedia(
    "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)"
  ).matches;

  if (!canUseCustomCursor) return;

  const cursor = document.querySelector(".cursor");
  if (!cursor) return;

  const interactive =
    "a, button, .nav-item, .hero-trigger, .contact-link, .footer-back, .skill-tag, .project-link, .project-more";

  const SPEED_THRESHOLD = 0.85;
  const HIDE_DELAY = 140;

  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;
  let ringX = mouseX;
  let ringY = mouseY;
  let lastX = mouseX;
  let lastY = mouseY;
  let lastTime = performance.now();
  let visible = false;
  let hideTimer = null;

  document.addEventListener("mousemove", (e) => {
    const now = performance.now();
    const dt = now - lastTime;

    if (dt > 0) {
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      const speed = Math.hypot(dx, dy) / dt;

      if (speed > SPEED_THRESHOLD) {
        document.body.classList.add("is-cursor-fast");
        clearTimeout(hideTimer);
        hideTimer = setTimeout(() => {
          document.body.classList.remove("is-cursor-fast");
        }, HIDE_DELAY);
      }
    }

    mouseX = e.clientX;
    mouseY = e.clientY;
    lastX = e.clientX;
    lastY = e.clientY;
    lastTime = now;

    if (!visible) {
      visible = true;
      ringX = mouseX;
      ringY = mouseY;
      cursor.classList.add("is-active");
    }
  });

  document.addEventListener("mouseleave", () => {
    visible = false;
    cursor.classList.remove("is-active");
    document.body.classList.remove("is-cursor-fast");
    clearTimeout(hideTimer);
  });

  document.querySelectorAll(interactive).forEach((el) => {
    el.addEventListener("mouseenter", () => cursor.classList.add("is-hover"));
    el.addEventListener("mouseleave", () => cursor.classList.remove("is-hover"));
  });

  function tick() {
    if (visible) {
      ringX += (mouseX - ringX) * 0.14;
      ringY += (mouseY - ringY) * 0.14;
      cursor.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
    }
    requestAnimationFrame(tick);
  }

  tick();
}

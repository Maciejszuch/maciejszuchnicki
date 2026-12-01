(() => {
  const yearEls = document.querySelectorAll("[data-year]");
  const year = String(new Date().getFullYear());
  yearEls.forEach((el) => {
    el.textContent = year;
  });

  const header = document.querySelector("[data-header]");
  const onScroll = () => {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 16);
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  const toggle = document.querySelector("[data-menu-toggle]");
  const mobileNav = document.querySelector("[data-mobile-nav]");
  if (toggle && mobileNav) {
    const setOpen = (open) => {
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      mobileNav.hidden = !open;
      document.body.style.overflow = open ? "hidden" : "";
    };

    toggle.addEventListener("click", () => {
      const open = toggle.getAttribute("aria-expanded") !== "true";
      setOpen(open);
    });

    mobileNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setOpen(false));
    });

    window.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
        setOpen(false);
      }
    });
  }

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const reveals = document.querySelectorAll(".reveal");
  const show = (el) => el.classList.add("is-visible");

  if (reduceMotion) {
    reveals.forEach(show);
  } else if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            show(entry.target);
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -5% 0px" }
    );
    reveals.forEach((el) => revealObserver.observe(el));
  } else {
    reveals.forEach(show);
  }

  window.setTimeout(() => {
    reveals.forEach((el) => {
      if (!el.classList.contains("is-visible")) show(el);
    });
  }, 2800);

  const parallaxEl = document.querySelector("[data-parallax] img");
  if (parallaxEl && !reduceMotion) {
    let ticking = false;
    const update = () => {
      const rect = parallaxEl.getBoundingClientRect();
      const viewH = window.innerHeight || 1;
      const progress = (viewH - rect.top) / (viewH + rect.height);
      const clamped = Math.max(0, Math.min(1, progress));
      const shift = (clamped - 0.5) * 14;
      parallaxEl.style.transform = `translate3d(0, ${shift}px, 0) scale(1.06)`;
      ticking = false;
    };
    window.addEventListener(
      "scroll",
      () => {
        if (!ticking) {
          window.requestAnimationFrame(update);
          ticking = true;
        }
      },
      { passive: true }
    );
    update();
  }

  // LinkedIn-style "see more" — truncate only in UI, never rewrite copy
  document.querySelectorAll("[data-expandable]").forEach((wrap) => {
    const text = wrap.querySelector("[data-preview]");
    const btn = wrap.querySelector("[data-more]");
    if (!text || !btn) return;

    const measure = () => {
      text.classList.add("is-clamped");
      const overflow = text.scrollHeight > text.clientHeight + 1;
      btn.hidden = !overflow;
      if (!overflow) text.classList.remove("is-clamped");
    };

    measure();
    window.addEventListener("resize", measure);

    btn.addEventListener("click", (event) => {
      event.preventDefault();
      event.stopPropagation();
      const expanded = btn.getAttribute("aria-expanded") === "true";
      if (expanded) {
        text.classList.add("is-clamped");
        btn.textContent = "see more";
        btn.setAttribute("aria-expanded", "false");
      } else {
        text.classList.remove("is-clamped");
        btn.textContent = "see less";
        btn.setAttribute("aria-expanded", "true");
      }
    });
  });
})();
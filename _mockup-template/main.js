(() => {
  // Mobile nav drawer
  const toggle = document.querySelector("[data-nav-toggle]");
  const drawer = document.querySelector("[data-mobile-drawer]");
  if (toggle && drawer) {
    toggle.addEventListener("click", () => {
      const open = drawer.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
    });
  }

  // Subtle scroll reveals (respecting prefers-reduced-motion)
  const reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduceMotion && "IntersectionObserver" in window) {
    document.documentElement.classList.add("js-ready");
    const items = document.querySelectorAll(".reveal");
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            io.unobserve(e.target);
          }
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -24px 0px" }
    );
    items.forEach((el) => io.observe(el));
  }

  // Demo contact form handler (no external submission)
  const form = document.querySelector("[data-contact-form]");
  if (form) {
    form.addEventListener("submit", (ev) => {
      ev.preventDefault();
      const status = form.querySelector("[data-form-status]");
      const phone = form.getAttribute("data-phone") || "";
      if (status) {
        status.textContent = phone
          ? "Preview form: on the live site this sends straight to the business. For immediate service, call " + phone + "."
          : "Preview form: on the live site this sends straight to the business.";
      }
      form.reset();
    });
  }
})();

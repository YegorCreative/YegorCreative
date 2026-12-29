// Minimal accessible navigation and demo inquiry handler
document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.getElementById("site-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(open));
    });
  }

  const form = document.querySelector("[data-demo-form]");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const status = form.querySelector(".form-status");
      const name = form.querySelector('input[name="name"]')?.value?.trim();
      if (!name) {
        if (status) status.textContent = "Please enter your name so we know who to reach.";
        return;
      }
      if (status) {
        status.textContent =
          "Thanks, " + name + "! This is a website proposal preview — in your live site, requests go straight to your inbox or phone.";
      }
      form.reset();
    });
  }
});

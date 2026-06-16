const header = document.querySelector(".site-header");
const navToggle = document.querySelector(".nav-toggle");
const revealItems = document.querySelectorAll(".reveal");

if (navToggle && header) {
  navToggle.addEventListener("click", () => {
    const isOpen = header.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  header.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      header.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });
}

revealItems.forEach((item) => item.classList.add("is-visible"));

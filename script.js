const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector(".site-nav");

menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Open menu" : "Close menu");
  siteNav.classList.toggle("is-open", !isOpen);
});

siteNav.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open menu");
    siteNav.classList.remove("is-open");
  }
});

const bookingForm = document.querySelector(".booking-form");
bookingForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = new FormData(bookingForm).get("name").trim();
  const message = bookingForm.querySelector(".form-message");
  message.textContent = `Thanks, ${name}! Your table request is ready. We'll be in touch soon.`;
  bookingForm.reset();
});

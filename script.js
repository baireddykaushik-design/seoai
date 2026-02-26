// Handle mobile navigation toggle
const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");

if (navToggle && navLinks) {
  navToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    navToggle.classList.toggle("open", isOpen);
  });

  // Close menu when a link is clicked (on mobile)
  navLinks.addEventListener("click", (event) => {
    if (event.target instanceof HTMLAnchorElement && navLinks.classList.contains("open")) {
      navLinks.classList.remove("open");
      navToggle.classList.remove("open");
    }
  });
}

// Set current year in footer
const yearSpan = document.getElementById("year");
if (yearSpan) {
  yearSpan.textContent = String(new Date().getFullYear());
}


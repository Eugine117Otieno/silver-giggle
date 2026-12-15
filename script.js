
// MOBILE NAVIGATION
function toggleMenu() {
  const nav = document.getElementById("navLinks");
  if (nav) {
    nav.classList.toggle("show");
  }
}

// MOVIE SEARCH
function filterCards(inputId, gridId) {
  const input = document.getElementById(inputId);
  const grid = document.getElementById(gridId);

  if (!input || !grid) return;

  const search = input.value.toLowerCase();
  const cards = grid.querySelectorAll(".media-card");

  cards.forEach(card => {
    const content = card.textContent.toLowerCase();
    card.style.display = content.includes(search) ? "" : "none";
  });
}

// NEWSLETTER FORM
const newsletterForm = document.getElementById("newsletterForm");

if (newsletterForm) {
  newsletterForm.addEventListener("submit", function(event) {
    event.preventDefault();

    document.getElementById("newsletterMessage").textContent =
      "Thank you for subscribing to SILVER-GIGGLE!";

    newsletterForm.reset();
  });
}

// CONTACT FORM
const contactForm = document.getElementById("contactForm");

if (contactForm) {
  contactForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if (!name || !email || !message) {
      document.getElementById("contactMessage").textContent =
        "Please complete all required fields.";
      return;
    }

    document.getElementById("contactMessage").textContent =
      "Thank you, " + name + "! Your message has been checked.";

    contactForm.reset();
  });
}

// CURRENT YEAR
document.querySelectorAll("footer").forEach(footer => {
  footer.innerHTML = footer.innerHTML.replace("2026", new Date().getFullYear());
});

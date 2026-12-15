
// ==================================
// SILVER-GIGGLE JAVASCRIPT
// ==================================

// 1. MOBILE NAVIGATION
function toggleMenu() {
  const nav = document.getElementById("navLinks");

  if (nav) {
    nav.classList.toggle("show");
  }
}

// 2. AUTOMATIC FOOTER YEAR
document.querySelectorAll(".year").forEach(element => {
  element.textContent = new Date().getFullYear();
});

// 3. MOVIE SEARCH
const movieSearch = document.getElementById("movieSearch");

if (movieSearch) {
  movieSearch.addEventListener("input", function () {
    const searchValue = this.value.toLowerCase();
    const cards = document.querySelectorAll("#movieGrid .media-card");
    const noMovies = document.getElementById("noMovies");

    let visibleCount = 0;

    cards.forEach(card => {
      const content = card.textContent.toLowerCase();

      if (content.includes(searchValue)) {
        card.style.display = "";
        visibleCount++;
      } else {
        card.style.display = "none";
      }
    });

    noMovies.hidden = visibleCount !== 0;
  });
}

// 4. NEWSLETTER SUBSCRIPTION
const newsletterForm = document.getElementById("newsletterForm");

if (newsletterForm) {
  newsletterForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const email = document.getElementById("newsletterEmail").value.trim();
    const message = document.getElementById("newsletterMessage");

    if (!email) {
      message.textContent = "Please enter your email address.";
      return;
    }

    message.textContent =
      "Thank you for joining SILVER-GIGGLE!";

    newsletterForm.reset();
  });
}

// 5. CONTACT FORM
const contactForm = document.getElementById("contactForm");

if (contactForm) {
  contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const subject = document.getElementById("subject").value.trim();
    const message = document.getElementById("message").value.trim();

    const output = document.getElementById("contactMessage");

    if (!name || !email || !subject || !message) {
      output.textContent = "Please complete all fields.";
      return;
    }

    output.textContent =
      "Thank you, " + name + "! Your message has been checked successfully.";

    contactForm.reset();
  });
}

// 6. CLOSE MOBILE MENU WHEN A LINK IS CLICKED
document.querySelectorAll("#navLinks a").forEach(link => {
  link.addEventListener("click", function () {
    const nav = document.getElementById("navLinks");

    if (nav) {
      nav.classList.remove("show");
    }
  });
});

// 7. WEBSITE INITIALIZATION
console.log("SILVER-GIGGLE website loaded successfully!");

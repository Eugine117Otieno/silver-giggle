
// SILVER-GIGGLE WEBSITE JAVASCRIPT

// AUTOMATIC COPYRIGHT YEAR
document.querySelectorAll(".year").forEach(function(element) {
    element.textContent = new Date().getFullYear();
});


// MOBILE NAVIGATION MENU
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", function() {
        navLinks.classList.toggle("active");
    });

    navLinks.querySelectorAll("a").forEach(function(link) {
        link.addEventListener("click", function() {
            navLinks.classList.remove("active");
        });
    });
}


// MOVIE SEARCH
const movieSearch = document.getElementById("movieSearch");
const movieCards = document.querySelectorAll(".movie-card");
const noMovies = document.getElementById("noMovies");

if (movieSearch) {
    movieSearch.addEventListener("input", function() {
        const searchValue = movieSearch.value.toLowerCase();
        let visibleMovies = 0;

        movieCards.forEach(function(movie) {
            const movieText = movie.textContent.toLowerCase();

            if (movieText.includes(searchValue)) {
                movie.style.display = "block";
                visibleMovies++;
            } else {
                movie.style.display = "none";
            }
        });

        if (noMovies) {
            noMovies.classList.toggle("hidden", visibleMovies !== 0);
        }
    });
}


// NEWSLETTER FORM
const newsletterForm = document.getElementById("newsletterForm");
const newsletterMessage = document.getElementById("newsletterMessage");

if (newsletterForm) {
    newsletterForm.addEventListener("submit", function(event) {
        event.preventDefault();

        newsletterMessage.textContent =
            "Thank you for subscribing to SILVER-GIGGLE!";

        newsletterForm.reset();
    });
}


// CONTACT FORM
const contactForm = document.getElementById("contactForm");
const contactMessage = document.getElementById("contactMessage");

if (contactForm) {
    contactForm.addEventListener("submit", function(event) {
        event.preventDefault();

        contactMessage.textContent =
            "Thank you! Your message has been prepared successfully.";

        contactForm.reset();
    });
}

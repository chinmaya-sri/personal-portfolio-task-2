
// Display a welcome message in the browser console
console.log("Welcome to My Portfolio!");

// Update the footer year automatically
const footerYear = document.querySelector("footer p");

if (footerYear) {
    footerYear.innerHTML =
        "&copy; " + new Date().getFullYear() +
        " My Portfolio. All rights reserved.";
}

// Contact form functionality
const contactForm = document.querySelector("#contact-form");

if (contactForm) {
    contactForm.addEventListener("submit", function(event) {
        event.preventDefault();

        alert("Thank you! Your message has been received.");

        contactForm.reset();
    });
}


// Dark Mode Toggle with Saved Preference
const themeButton = document.querySelector("#theme-toggle");

// Load previously saved theme
const savedTheme = localStorage.getItem("portfolio-theme");

if (savedTheme === "dark") {
    document.body.classList.add("dark-theme");
}

if (themeButton) {

    // Update button text
    themeButton.textContent =
        document.body.classList.contains("dark-theme")
            ? "☀️ Light Mode"
            : "🌙 Dark Mode";

    // Toggle theme when clicked
    themeButton.addEventListener("click", function () {

        document.body.classList.toggle("dark-theme");

        if (document.body.classList.contains("dark-theme")) {
            localStorage.setItem("portfolio-theme", "dark");
            themeButton.textContent = "☀️ Light Mode";
        } else {
            localStorage.setItem("portfolio-theme", "light");
            themeButton.textContent = "🌙 Dark Mode";
        }
    });
}
// Mobile Navigation Menu
const menuButton = document.querySelector("#menu-toggle");
const navigation = document.querySelector("#main-navigation");

if (menuButton && navigation) {

    menuButton.addEventListener("click", function () {

        navigation.classList.toggle("active");

        const isOpen = navigation.classList.contains("active");

        menuButton.textContent = isOpen ? "✕ Close" : "☰ Menu";

        menuButton.setAttribute("aria-expanded", isOpen);

        menuButton.setAttribute(
            "aria-label",
            isOpen ? "Close navigation menu" : "Open navigation menu"
        );
    });
}
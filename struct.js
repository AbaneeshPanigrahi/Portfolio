
// MOBILE NAVIGATION

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", function () {
    const isOpen = navLinks.classList.toggle("active");

    menuBtn.textContent = isOpen ? "✕" : "☰";
    menuBtn.setAttribute("aria-expanded", String(isOpen));
});

// CLOSE MENU AFTER CLICKING A LINK

document.querySelectorAll(".nav-links a").forEach(function (link) {
    link.addEventListener("click", function () {
        navLinks.classList.remove("active");
        menuBtn.textContent = "☰";
        menuBtn.setAttribute("aria-expanded", "false");
    });
});

// LIGHT AND DARK THEME

const themeToggle = document.getElementById("themeToggle");

function setTheme(theme) {
    const darkMode = theme === "dark";

    document.body.classList.toggle("dark-theme", darkMode);

    themeToggle.textContent = darkMode ? "☀" : "☾";

    themeToggle.setAttribute(
        "aria-label",
        darkMode ? "Switch to light theme" : "Switch to dark theme"
    );

    localStorage.setItem("portfolioTheme", theme);
}

// LOAD SAVED THEME

const savedTheme = localStorage.getItem("portfolioTheme");

setTheme(savedTheme === "dark" ? "dark" : "light");

// CHANGE THEME WHEN BUTTON IS CLICKED

themeToggle.addEventListener("click", function () {
    const currentTheme = document.body.classList.contains("dark-theme")
        ? "dark"
        : "light";

    setTheme(currentTheme === "dark" ? "light" : "dark");
});

// AUTOMATIC COPYRIGHT YEAR

document.getElementById("year").textContent =
    new Date().getFullYear();

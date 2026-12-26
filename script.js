// Set the address that should receive messages from the contact form.
const RECIPIENT_EMAIL = "your-email@example.com";

const root = document.documentElement;

// Mobile Navigation Menu
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

function setMenu(open) {
    navLinks.classList.toggle("active", open);
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
}

menuBtn.addEventListener("click", () => {
    setMenu(!navLinks.classList.contains("active"));
});

// Close the menu after choosing a link, or when Escape is pressed
document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => setMenu(false));
});

document.addEventListener("keydown", event => {
    if (event.key === "Escape") setMenu(false);
});

// Dark / Light Mode
// With no saved choice the page follows the device setting.
const themeToggle = document.getElementById("themeToggle");

try {
    const saved = localStorage.getItem("theme");
    if (saved === "light" || saved === "dark") {
        root.setAttribute("data-theme", saved);
    }
} catch (error) {
    // Storage can be blocked; the page still works without it.
}

themeToggle.addEventListener("click", () => {
    let current = root.getAttribute("data-theme");

    if (!current) {
        current = window.matchMedia("(prefers-color-scheme: light)").matches
            ? "light"
            : "dark";
    }

    const next = current === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);

    try {
        localStorage.setItem("theme", next);
    } catch (error) {
        // Ignore storage errors.
    }
});

// Profile photo: show the initials if the image file is missing
const profileImage = document.querySelector(".profile-placeholder img");

if (profileImage) {
    const hideImage = () => profileImage.classList.add("is-missing");
    profileImage.addEventListener("error", hideImage);
    if (profileImage.complete && profileImage.naturalWidth === 0) hideImage();
}

// Highlight the nav link of the section being viewed
if ("IntersectionObserver" in window) {
    const linkById = {};

    document.querySelectorAll(".nav-links a").forEach(link => {
        linkById[link.getAttribute("href").slice(1)] = link;
    });

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting && linkById[entry.target.id]) {
                Object.values(linkById).forEach(link => link.classList.remove("current"));
                linkById[entry.target.id].classList.add("current");
            }
        });
    }, { rootMargin: "-40% 0px -55% 0px" });

    Object.keys(linkById).forEach(id => {
        const section = document.getElementById(id);
        if (section) observer.observe(section);
    });
}

// Contact Form
const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

contactForm.addEventListener("submit", event => {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if (!name || !email || !message) {
        formStatus.textContent = "Please fill in all fields.";
        return;
    }

    if (!emailPattern.test(email)) {
        formStatus.textContent = "Please enter a valid email address, like name@example.com.";
        return;
    }

    // Opens the visitor's email application with the message filled in
    const subject = encodeURIComponent(`Portfolio message from ${name}`);
    const body = encodeURIComponent(
        `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
    );

    formStatus.textContent = "Opening your email application...";

    window.location.href =
        `mailto:${RECIPIENT_EMAIL}?subject=${subject}&body=${body}`;
});
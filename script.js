// Navbar hover effect
const navItems = document.querySelectorAll("#nav h4");

navItems.forEach(item => {
    item.addEventListener("mouseenter", () => {
        item.style.opacity = "0.6";
    });

    item.addEventListener("mouseleave", () => {
        item.style.opacity = "1";
    });
});

// Button click action
const buttons = document.querySelectorAll("button");

buttons.forEach(btn => {
    btn.addEventListener("click", () => {
        alert("This feature will be available soon 🚀");
    });
});

// Fade-in animation on scroll
const sections = document.querySelectorAll("#center, #mid, #bottom");

window.addEventListener("scroll", () => {
    sections.forEach(section => {
        const sectionTop = section.getBoundingClientRect().top;
        const screenHeight = window.innerHeight;

        if (sectionTop < screenHeight - 100) {
            section.classList.add("show");
        }
    });
});

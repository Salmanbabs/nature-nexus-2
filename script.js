const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});

// SMART SECTION NAVIGATOR

const scrollBtn = document.getElementById("scroll-btn");

const sections = [
    "home",
    "about",
    "services",
    "impact",
    "get-involved",
    "contact"
];

scrollBtn.addEventListener("click", () => {

    const scrollPosition = window.scrollY + 150;

    let currentSectionIndex = 0;

    sections.forEach((id, index) => {
        const section = document.getElementById(id);

        if (
            section.offsetTop <= scrollPosition &&
            section.offsetTop + section.offsetHeight > scrollPosition
        ) {
            currentSectionIndex = index;
        }
    });

    if (currentSectionIndex === sections.length - 1) {

        document.getElementById("home").scrollIntoView({
            behavior: "smooth"
        });

    } else {

        document.getElementById(
            sections[currentSectionIndex + 1]
        ).scrollIntoView({
            behavior: "smooth"
        });

    }

});

window.addEventListener("scroll", () => {

    const icon = scrollBtn.querySelector("i");

    const contactSection = document.getElementById("contact");

    if (window.scrollY >= contactSection.offsetTop - 200) {

        icon.className = "bx bx-up-arrow-alt";

    } else {

        icon.className = "bx bx-down-arrow-alt";

    }

});


// =================================
// MOBILE NAVIGATION
// =================================

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const navItems = document.querySelectorAll(".nav-links a");


function closeMenu() {
    navLinks.classList.remove("open");
    menuToggle.classList.remove("open");

    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
}


menuToggle.addEventListener("click", () => {

    const isOpen = navLinks.classList.toggle("open");

    menuToggle.classList.toggle("open", isOpen);

    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation" : "Open navigation"
    );

});


navItems.forEach(link => {

    link.addEventListener("click", () => {
        closeMenu();
    });

});


document.addEventListener("click", event => {

    if (
        !navLinks.contains(event.target) &&
        !menuToggle.contains(event.target)
    ) {
        closeMenu();
    }

});


// =================================
// SCROLL REVEAL
// =================================

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {

    const revealObserver = new IntersectionObserver(
        (entries, observer) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    observer.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.12
        }
    );

    revealElements.forEach(element => {
        revealObserver.observe(element);
    });

} else {

    revealElements.forEach(element => {
        element.classList.add("visible");
    });

}


// =================================
// CONTACT FORM DEMO
// =================================

const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");


contactForm.addEventListener("submit", event => {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();

    const email = document.getElementById("email").value.trim();

    const message = document.getElementById("message").value.trim();


    if (!name || !email || !message) {

        formStatus.textContent = "Please complete all fields.";

        return;

    }


    formStatus.textContent =
        "This is a demo form. No message has been sent.";

    contactForm.reset();

});


// =================================
// FOOTER YEAR
// =================================

document.getElementById("year").textContent =
    new Date().getFullYear();


// =================================
// CONSOLE
// =================================

console.log("Shanto Portfolio 2.0 loaded successfully!");

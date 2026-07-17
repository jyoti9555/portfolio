/* ==========================================
   TYPED TEXT ANIMATION
========================================== */

const typed = new Typed("#typing", {
    strings: [
        "MERN Stack Developer",
        "Frontend Developer",
        "React Developer",
        "Web Designer",
        "JavaScript Enthusiast"
    ],
    typeSpeed: 80,
    backSpeed: 50,
    backDelay: 1500,
    loop: true
});


/* ==========================================
   STICKY NAVBAR SHADOW
========================================== */

const header = document.querySelector("header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {

        header.style.boxShadow = "0 0 20px rgba(0,171,240,.4)";

    } else {

        header.style.boxShadow = "none";

    }

});


/* ==========================================
   ACTIVE NAVBAR LINK
========================================== */

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 150;
        const sectionHeight = section.offsetHeight;

        if (pageYOffset >= sectionTop) {

            current = section.getAttribute("id");

        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {

            link.classList.add("active");

        }

    });

});


/* ==========================================
   SCROLL TO TOP BUTTON
========================================== */

const scrollBtn = document.querySelector(".scroll-top");

window.addEventListener("scroll", () => {

    if (window.scrollY > 300) {

        scrollBtn.style.opacity = "1";
        scrollBtn.style.visibility = "visible";

    } else {

        scrollBtn.style.opacity = "0";
        scrollBtn.style.visibility = "hidden";

    }

});


/* ==========================================
   SMOOTH SCROLL
========================================== */

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function (e) {

        e.preventDefault();

        document.querySelector(this.getAttribute("href"))
            .scrollIntoView({

                behavior: "smooth"

            });

    });

});


/* ==========================================
   SCROLL REVEAL ANIMATION
========================================== */

const revealElements = document.querySelectorAll(
    ".hero-content,.hero-image,.about-container,.skill-box,.service-box,.education-box,.project-card,.contact-container"
);

function reveal() {

    revealElements.forEach(el => {

        const windowHeight = window.innerHeight;
        const revealTop = el.getBoundingClientRect().top;

        if (revealTop < windowHeight - 120) {

            el.classList.add("show");

        }

    });

}

window.addEventListener("scroll", reveal);
window.addEventListener("load", reveal);

/* ==========================================
   CONTACT FORM EMAIL SEND
========================================== */

emailjs.init("nhnrCMoOfQYp25R20");


const form = document.querySelector(".contact-form");


if(form){

form.addEventListener("submit", function(e){

    e.preventDefault();


    emailjs.sendForm(
        "service_8n203ge",
        "template_9q0ou47",
        this
    )
    .then(function(){

        alert("Thank You! Your message has been sent successfully.");

        form.reset();

    })
    .catch(function(error){

        alert("Message failed!");

        console.log(error);

    });

});

}

/* ==========================================
   IMAGE HOVER EFFECT
========================================== */

const heroImage = document.querySelector(".hero-image img");

if (heroImage) {

    heroImage.addEventListener("mousemove", () => {

        heroImage.style.transform = "scale(1.05) rotate(3deg)";

    });

    heroImage.addEventListener("mouseleave", () => {

        heroImage.style.transform = "scale(1) rotate(0deg)";

    });

}


/* ==========================================
   PROJECT CARD EFFECT
========================================== */

const cards = document.querySelectorAll(".project-card");

cards.forEach(card => {

    card.addEventListener("mouseenter", () => {

        card.style.transform = "translateY(-15px) scale(1.02)";

    });

    card.addEventListener("mouseleave", () => {

        card.style.transform = "translateY(0) scale(1)";

    });

});


/* ==========================================
   PRELOADER (OPTIONAL)
========================================== */

window.addEventListener("load", () => {

    document.body.style.opacity = "1";

});


/* ==========================================
   CONSOLE MESSAGE
========================================== */

console.log("%cWelcome to Jyoti Kumari Portfolio 🚀",
"color:#00abf0;font-size:18px;font-weight:bold;");

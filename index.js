
/* =====================================
   01. WEBSITE LOADER
===================================== */

window.addEventListener("load", () => {

    const loader = document.getElementById("loader");

    setTimeout(() => {
        loader.classList.add("hidden");
    }, 1200);

});


/* =====================================
   02. TYPING TEXT ANIMATION
===================================== */

const typingText = document.getElementById("typingText");

const words = [
    "Technology Enthusiast",
    "Future AI Engineer",
    "Developer",
    "Creative Thinker",
    "Problem Solver"
];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {

    const currentWord = words[wordIndex];

    if (!deleting) {

        typingText.textContent =
            currentWord.substring(0, charIndex + 1);

        charIndex++;

        if (charIndex === currentWord.length) {

            deleting = true;

            setTimeout(typeEffect, 1400);
            return;

        }

    } else {

        typingText.textContent =
            currentWord.substring(0, charIndex - 1);

        charIndex--;

        if (charIndex === 0) {

            deleting = false;

            wordIndex = (wordIndex + 1) % words.length;

        }

    }

    setTimeout(typeEffect, deleting ? 45 : 90);

}

typeEffect();


/* =====================================
   03. SCROLL REVEAL ANIMATION
===================================== */

const revealElements =
    document.querySelectorAll(".reveal");

const observer = new IntersectionObserver(

    (entries) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {

                entry.target.classList.add("active");

                observer.unobserve(entry.target);

            }

        });

    },

    {
        threshold: 0.12,
        rootMargin: "0px 0px -40px 0px"
    }

);

revealElements.forEach((element) => {

    observer.observe(element);

});


/* =====================================
   04. SCROLL PROGRESS BAR
===================================== */

const progressBar =
    document.getElementById("scrollProgress");

function updateProgress() {

    const scrollTop =
        window.scrollY;

    const scrollHeight =
        document.documentElement.scrollHeight -
        window.innerHeight;

    const progress =
        scrollHeight > 0
        ? (scrollTop / scrollHeight) * 100
        : 0;

    progressBar.style.width = progress + "%";

}

window.addEventListener("scroll", updateProgress);


/* =====================================
   05. NAVBAR SCROLL EFFECT
===================================== */

const header =
    document.getElementById("header");

function updateNavbar() {

    if (window.scrollY > 50) {

        header.classList.add("scrolled");

    } else {

        header.classList.remove("scrolled");

    }

}

window.addEventListener("scroll", updateNavbar);


/* =====================================
   06. MOBILE NAVIGATION
===================================== */

const menuToggle =
    document.getElementById("menuToggle");

const navLinks =
    document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {

    navLinks.classList.toggle("open");

});

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("open");

    });

});


/* =====================================
   07. PARTICLE GENERATOR
===================================== */

const particleContainer =
    document.getElementById("particles");

function createParticles() {

    const totalParticles =
        window.innerWidth < 600 ? 15 : 35;

    for (let i = 0; i < totalParticles; i++) {

        const particle =
            document.createElement("span");

        particle.classList.add("particle");

        particle.style.left =
            Math.random() * 100 + "%";

        particle.style.top =
            Math.random() * 100 + "%";

        particle.style.animationDuration =
            (5 + Math.random() * 10) + "s";

        particle.style.animationDelay =
            (Math.random() * 5) + "s";

        particleContainer.appendChild(particle);

    }

}

createParticles();


/* =====================================
   08. MOUSE GLOW EFFECT
===================================== */

const mouseGlow =
    document.getElementById("mouseGlow");

if (window.matchMedia("(pointer: fine)").matches) {

    document.addEventListener("mousemove", (event) => {

        mouseGlow.style.left =
            event.clientX + "px";

        mouseGlow.style.top =
            event.clientY + "px";

    });

}


/* =====================================
   09. PROJECT 3D HOVER
===================================== */

const projectCards =
    document.querySelectorAll(".project-card");

if (window.matchMedia("(pointer: fine)").matches) {

    projectCards.forEach(card => {

        card.addEventListener("mousemove", (event) => {

            const rect =
                card.getBoundingClientRect();

            const x =
                event.clientX - rect.left;

            const y =
                event.clientY - rect.top;

            const centerX =
                rect.width / 2;

            const centerY =
                rect.height / 2;

            const rotateX =
                (centerY - y) / 20;

            const rotateY =
                (x - centerX) / 20;

            card.style.transform =
                `perspective(900px)
                 rotateX(${rotateX}deg)
                 rotateY(${rotateY}deg)
                 translateY(-5px)`;

        });

        card.addEventListener("mouseleave", () => {

            card.style.transform =
                "perspective(900px) rotateX(0) rotateY(0)";

        });

    });

}


/* =====================================
   10. BACK TO TOP BUTTON
===================================== */

const backToTop =
    document.getElementById("backToTop");

window.addEventListener("scroll", () => {

    if (window.scrollY > 500) {

        backToTop.classList.add("show");

    } else {

        backToTop.classList.remove("show");

    }

});

backToTop.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


/* =====================================
   11. ACTIVE NAVIGATION
===================================== */

const sections =
    document.querySelectorAll("main section[id]");

const navItems =
    document.querySelectorAll(".nav-links a");

const sectionObserver = new IntersectionObserver(

    (entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                navItems.forEach(link => {

                    link.classList.remove("active");

                    if (
                        link.getAttribute("href") ===
                        "#" + entry.target.id
                    ) {

                        link.classList.add("active");

                    }

                });

            }

        });

    },

    {
        threshold: 0.35
    }

);

sections.forEach(section => {

    sectionObserver.observe(section);

});


/* =====================================
   12. PAGE VISIBILITY
===================================== */

document.addEventListener("visibilitychange", () => {

    if (document.hidden) {

        document.title = "Come Back Soon | SHEWRIAR";

    } else {

        document.title =
            "SHEWRIAR | Creative Developer";

    }

});


/* =====================================
   13. CONSOLE BRANDING
===================================== */

console.log(
    "%c SHEWRIAR ",
    "background:#8b5cf6;color:white;font-size:25px;padding:10px;"
);

console.log(
    "Welcome to my digital world!"
);

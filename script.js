
document.addEventListener("DOMContentLoaded", () => {

    // Register GSAP ScrollTrigger
    gsap.registerPlugin(ScrollTrigger);

    // Hero entrance animation
    const heroTimeline = gsap.timeline();

    heroTimeline
        .from(".eyebrow", {
            y: 20,
            opacity: 0,
            duration: 0.8
        })
        .from(".hero h1", {
            y: 70,
            opacity: 0,
            duration: 1,
            ease: "power4.out"
        })
        .from(".hero-description", {
            y: 30,
            opacity: 0,
            duration: 0.7
        })
        .from(".hero-buttons a", {
            y: 20,
            opacity: 0,
            stagger: 0.2,
            duration: 0.6
        })
        .from(".hero-visual", {
            scale: 0.7,
            opacity: 0,
            duration: 1,
            ease: "back.out(1.5)"
        }, "-=1");

    // Scroll reveal animations
    gsap.utils.toArray(".reveal").forEach((element) => {

        gsap.to(element, {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: "power3.out",

            scrollTrigger: {
                trigger: element,
                start: "top 85%",
                toggleActions: "play none none reverse"
            }
        });

    });

    // Floating stars background
    const starsContainer = document.querySelector(".stars");

    for (let i = 0; i < 45; i++) {

        const star = document.createElement("span");

        star.className = "background-star";

        star.style.left = Math.random() * 100 + "%";
        star.style.top = Math.random() * 100 + "%";
        star.style.animationDelay = Math.random() * 5 + "s";
        star.style.animationDuration = (2 + Math.random() * 4) + "s";

        starsContainer.appendChild(star);
    }

    // Mouse glow effect
    const glow = document.querySelector(".cursor-glow");

    document.addEventListener("mousemove", (event) => {

        gsap.to(glow, {
            x: event.clientX,
            y: event.clientY,
            duration: 0.5,
            ease: "power2.out"
        });

    });

    // Floating heart particles
    function createHeart() {

        const heart = document.createElement("div");

        heart.innerHTML = Math.random() > 0.5 ? "♡" : "✦";

        heart.className = "heart-particle";

        heart.style.left = Math.random() * 100 + "vw";
        heart.style.fontSize = (12 + Math.random() * 18) + "px";

        document.body.appendChild(heart);

        gsap.to(heart, {
            y: -window.innerHeight,
            x: Math.random() * 100 - 50,
            opacity: 0,
            rotation: 180,
            duration: 7 + Math.random() * 5,
            ease: "none",
            onComplete: () => heart.remove()
        });

    }

    setInterval(createHeart, 1800);

    // Navigation active section
    const sections = document.querySelectorAll("section[id]");
    const navLinks = document.querySelectorAll(".nav-links a");

    window.addEventListener("scroll", () => {

        let current = "";

        sections.forEach(section => {

            const sectionTop = section.offsetTop - 150;

            if (window.scrollY >= sectionTop) {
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

});

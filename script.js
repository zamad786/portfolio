// =====================================================
// PORTFOLIO JAVASCRIPT
// Muhammad Zamad Qureshi — Enhanced
// =====================================================

// DOM Ready helper
const ready = (fn) => {
    if (document.readyState !== 'loading') fn();
    else document.addEventListener('DOMContentLoaded', fn);
};

// Utility: Check if user prefers reduced motion
const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Utility: Check if device is touch/mobile
const isTouchDevice = () => 'ontouchstart' in window || navigator.maxTouchPoints > 0;



// =====================================================
// GLOBAL ANIMATED BACKGROUND (Canvas Particles)
// =====================================================

class BackgroundCanvas {
    constructor(canvasId) {
        this.canvas = document.getElementById(canvasId);
        if (!this.canvas) return;
        this.ctx = this.canvas.getContext('2d');
        this.particles = [];
        this.particleCount = this.getOptimalParticleCount();
        this.init();
        this.animate();
    }

    getOptimalParticleCount() {
        const w = window.innerWidth;
        if (w <= 480) return 25;       // mobile
        if (w <= 768) return 45;      // tablet
        return 70;                     // desktop
    }

    init() {
        this.resizeCanvas();
        window.addEventListener('resize', () => this.resizeCanvas());
        for (let i = 0; i < this.particleCount; i++) {
            this.particles.push({
                x: Math.random() * this.canvas.width,
                y: Math.random() * this.canvas.height,
                vx: (Math.random() - 0.5) * 0.3,
                vy: (Math.random() - 0.5) * 0.3,
                size: Math.random() * 2 + 1,
                opacity: Math.random() * 0.4 + 0.1
            });
        }
    }

    resizeCanvas() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
        // Keep particle count in sync with screen size
        const target = this.getOptimalParticleCount();
        if (target !== this.particleCount) {
            this.particleCount = target;
            this.particles = [];
            for (let i = 0; i < this.particleCount; i++) {
                this.particles.push({
                    x: Math.random() * this.canvas.width,
                    y: Math.random() * this.canvas.height,
                    vx: (Math.random() - 0.5) * 0.3,
                    vy: (Math.random() - 0.5) * 0.3,
                    size: Math.random() * 2 + 1,
                    opacity: Math.random() * 0.4 + 0.1
                });
            }
        }
    }

    animate() {
        if (!this.canvas) return;
        const ctx = this.ctx;
        const isDark = document.body.classList.contains('dark-mode');
        const baseColor = isDark ? '224, 242, 254' : '37, 99, 235';

        ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        // Draw particles
        ctx.fillStyle = `rgba(${baseColor}, 0.3)`;
        for (const p of this.particles) {
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.fill();

            // Move
            p.x += p.vx;
            p.y += p.vy;

            // Wrap around
            if (p.x < 0) p.x = this.canvas.width;
            if (p.x > this.canvas.width) p.x = 0;
            if (p.y < 0) p.y = this.canvas.height;
            if (p.y > this.canvas.height) p.y = 0;
        }

        // Draw connecting lines
        ctx.strokeStyle = `rgba(${baseColor}, 0.1)`;
        ctx.lineWidth = 1;
        for (let i = 0; i < this.particles.length; i++) {
            for (let j = i + 1; j < this.particles.length; j++) {
                const dx = this.particles[i].x - this.particles[j].x;
                const dy = this.particles[i].y - this.particles[j].y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < 100) {
                    ctx.globalAlpha = 1 - dist / 100;
                    ctx.beginPath();
                    ctx.moveTo(this.particles[i].x, this.particles[i].y);
                    ctx.lineTo(this.particles[j].x, this.particles[j].y);
                    ctx.stroke();
                }
            }
        }
        ctx.globalAlpha = 1;
        requestAnimationFrame(() => this.animate());
    }
}

// Only init if not reduced motion
if (!prefersReducedMotion()) {
    ready(() => new BackgroundCanvas('bgCanvas'));
}



// =====================================================
// DARK MODE TOGGLE
// =====================================================

ready(() => {

    const darkModeBtn = document.getElementById("darkModeBtn");

    // Load saved theme
    const currentTheme = localStorage.getItem("theme");
    if (currentTheme === "dark") {
        document.body.classList.add("dark-mode");
        darkModeBtn.textContent = "☀️";
    }

    if (!darkModeBtn) return;

    darkModeBtn.addEventListener("click", () => {

        document.body.classList.toggle("dark-mode");

        if (document.body.classList.contains("dark-mode")) {
            darkModeBtn.textContent = "☀️";
            darkModeBtn.style.transform = "scale(1.1) rotate(180deg)";
            setTimeout(() => {
                darkModeBtn.style.transform = "rotate(180deg)";
            }, 300);
            localStorage.setItem("theme", "dark");
        } else {
            darkModeBtn.textContent = "🌙";
            darkModeBtn.style.transform = "scale(1.1) rotate(0deg)";
            setTimeout(() => {
                darkModeBtn.style.transform = "rotate(0deg)";
            }, 300);
            localStorage.setItem("theme", "light");
        }

    });

});



// =====================================================
// RANDOM JOKE API
// =====================================================

ready(() => {

    const jokeBtn = document.getElementById("jokeBtn");
    const jokeText = document.getElementById("joke");

    async function loadJoke() {
        jokeText.innerHTML = "Loading joke... 😂";
        try {
            const response = await fetch(
                "https://official-joke-api.appspot.com/random_joke"
            );
            const data = await response.json();
            jokeText.innerHTML = `
                ${data.setup}
                <br><br>
                ${data.punchline}
            `;
        } catch (error) {
            jokeText.textContent =
                "Unable to fetch a joke. Please try again.";
            console.error(error);
        }
    }

    if (jokeBtn) {
        jokeBtn.addEventListener("click", loadJoke);
    }

});



// =====================================================
// TYPING / ROTATING TEXT EFFECT
// =====================================================

ready(() => {

    const typingElement = document.getElementById("typingText");
    if (!typingElement) return;

    const rotatingTexts = [
        "AI & Network Security Researcher",
        "Federated Learning Researcher",
        "6G Security Enthusiast",
        "Cybersecurity Researcher",
        "GenAI Developer",
        "Deep Learning Researcher",
        "IoT Security Researcher"
    ];

    let textIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let isPaused = false;

    const typingSpeed = 80;    // ms per char when typing
    const deleteSpeed = 40;    // ms per char when deleting
    const pauseEnd = 3000;     // pause after full text shown
    const pauseStart = 600;    // pause before starting next text

    function type() {
        if (isPaused) return;

        const currentText = rotatingTexts[textIndex];
        const displayText = isDeleting
            ? currentText.substring(0, charIndex - 1)
            : currentText.substring(0, charIndex + 1);

        typingElement.textContent = displayText;

        if (isDeleting) {
            charIndex--;
            if (charIndex < 0) {
                isDeleting = false;
                textIndex = (textIndex + 1) % rotatingTexts.length;
                isPaused = true;
                setTimeout(() => {
                    isPaused = false;
                    setTimeout(type, 50);
                }, pauseStart);
                return;
            }
            setTimeout(type, deleteSpeed);
        } else {
            charIndex++;
            if (charIndex >= currentText.length) {
                isDeleting = true;
                isPaused = true;
                setTimeout(() => {
                    isPaused = false;
                    setTimeout(type, 50);
                }, pauseEnd);
                return;
            }
            setTimeout(type, typingSpeed);
        }
    }

    // Add typing cursor
    const cursorSpan = document.createElement('span');
    cursorSpan.className = 'typing-cursor';
    cursorSpan.textContent = '|';
    typingElement.parentNode.insertBefore(cursorSpan, typingElement.nextSibling);

    // Start typing (skip animation if user prefers reduced motion)
    if (prefersReducedMotion()) {
        typingElement.textContent = rotatingTexts[0];
    } else {
        type();
    }

});



// =====================================================
// SCROLL PROGRESS INDICATOR
// =====================================================

ready(() => {

    const progressBar = document.getElementById("progressBar");
    if (!progressBar) return;

    function updateProgress() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (scrollTop / scrollHeight) * 100;
        progressBar.style.width = scrolled + "%";
    }

    window.addEventListener("scroll", updateProgress);
    updateProgress();

});



// =====================================================
// ADVANCED SCROLL REVEAL SYSTEM
// =====================================================

ready(() => {

    // Get default stagger delay based on device
    const baseStagger = isTouchDevice() ? 80 : 100;
    const reducedDelay = prefersReducedMotion() ? 0 : baseStagger;

    // Helper: observe elements and animate on scroll
    function createObserver(options) {
        const defaultOptions = {
            threshold: 0.1,
            rootMargin: "0px 0px -50px 0px",
            ...options
        };

        return new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    const el = entry.target;
                    const delay = parseFloat(el.dataset.delay) || 0;

                    setTimeout(() => {
                        el.classList.add("animated");

                        // Trigger sub-animations (stats, skills)
                        triggerSubAnimations(el);
                    }, delay * 1000);

                    observer.unobserve(el);
                }
            });
        }, defaultOptions);
    }

    const observer = createObserver();

    // Observe all elements with data-animate
    const animatedElements = document.querySelectorAll("[data-animate]");
    animatedElements.forEach((el) => {
        observer.observe(el);
    });

    // Staggered reveal for children within a container
    function setupStaggeredReveal(containerSelector, childSelector, staggerDelay) {
        const containers = document.querySelectorAll(containerSelector);
        containers.forEach((container) => {
            const observer = new IntersectionObserver((entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        const children = entry.target.querySelectorAll(childSelector);
                        children.forEach((child, index) => {
                            child.style.transitionDelay = index * staggerDelay + "ms";
                            child.classList.add("animated");
                        });
                        observer.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.1, rootMargin: "0px 0px -50px 0px" });

            observer.observe(container);
        });
    }

    // Setup staggered reveals
    setupStaggeredReveal(".stats", ".stat-card", 150);
    setupStaggeredReveal(".research-grid", ".research-card", 120);
    setupStaggeredReveal(".project-grid", ".project-card", 150);
    setupStaggeredReveal(".contact-grid", ".contact-card", 120);
    setupStaggeredReveal("#education .timeline", ".timeline-item", 200);
    setupStaggeredReveal("#skills", ".skill", 120);

    // Trigger sub-animations (stat count, skill bars)
    function triggerSubAnimations(element) {
        // Stat number count
        const statNumbers = element.querySelectorAll(".stat-number[data-target]");
        statNumbers.forEach((numEl) => {
            const target = numEl.dataset.target;
            if (target.includes("+")) {
                // For values like "2+", just show as-is
                numEl.style.opacity = "1";
                numEl.style.transform = "translateY(0)";
            } else {
                // Count up if it's a number
                const num = parseInt(target);
                if (!isNaN(num)) {
                    let count = 0;
                    const increment = num / 30;
                    const timer = setInterval(() => {
                        count += increment;
                        if (count >= num) {
                            count = num;
                            clearInterval(timer);
                        }
                        numEl.textContent = Math.floor(count);
                    }, 30);
                }
            }
        });

        // Skill progress bars
        const progressBars = element.querySelectorAll(".progress[data-width]");
        progressBars.forEach((bar) => {
            const targetWidth = bar.dataset.width;
            bar.style.width = targetWidth;
        });
    }

    // Also trigger sub-animations immediately if element is already visible
    animatedElements.forEach((el) => {
        if (el.classList.contains("animated") || el.getBoundingClientRect().top < window.innerHeight * 0.8) {
            triggerSubAnimations(el);
        }
    });

});



// =====================================================
// NAVBAR SCROLL EFFECT (GLASSMORPHISM)
// =====================================================

ready(() => {

    const nav = document.querySelector("nav");
    if (!nav) return;

    function handleNavScroll() {
        if (window.scrollY > 50) {
            nav.classList.add("scrolled");
        } else {
            nav.classList.remove("scrolled");
        }
    }

    window.addEventListener("scroll", handleNavScroll);
    handleNavScroll();

});



// =====================================================
// TIMELINE LINE GROW ANIMATION
// =====================================================

ready(() => {

    const timeline = document.querySelector(".timeline");
    if (!timeline) return;

    const timelineObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("grow");
                timelineObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.3 });

    timelineObserver.observe(timeline);

});



// =====================================================
// SKILLS ANIMATION TRIGGER
// =====================================================

ready(() => {

    const skillsSection = document.getElementById("skills");
    const progressBars = document.querySelectorAll(".progress[data-width]");

    // Start with zero width
    progressBars.forEach((bar) => {
        bar.style.width = "0";
    });

    if (!skillsSection) return;

    const skillsObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                progressBars.forEach((bar) => {
                    const targetWidth = bar.dataset.width;
                    bar.style.width = targetWidth;
                });
                skillsObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.3 });

    skillsObserver.observe(skillsSection);

});



// =====================================================
// CUSTOM CURSOR EFFECT
// =====================================================

ready(() => {

    // Disable on touch devices
    if (isTouchDevice()) return;

    const cursorDot = document.querySelector(".cursor-dot");
    const cursorFollower = document.querySelector(".cursor-follower");
    if (!cursorDot || !cursorFollower) return;

    let mouseX = 0;
    let mouseY = 0;
    let followerX = 0;
    let followerY = 0;

    const ease = 0.15;

    // Track mouse position
    document.addEventListener("mousemove", (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });

    // Smooth follower animation using requestAnimationFrame
    function animateCursor() {
        followerX += (mouseX - followerX) * ease;
        followerY += (mouseY - followerY) * ease;

        cursorDot.style.transform = `translate(${mouseX}px, ${mouseY}px) translate(-50%, -50%)`;
        cursorFollower.style.transform = `translate(${followerX}px, ${followerY}px) translate(-50%, -50%)`;

        requestAnimationFrame(animateCursor);
    }
    animateCursor();

    // Enlarge follower on hover over interactive elements
    const hoverElements = document.querySelectorAll(
        "a, button, .stat-card, .research-card, .project-card, .publication-card, .contact-card, .hero-badge, .btn"
    );

    hoverElements.forEach((el) => {
        el.addEventListener("mouseenter", () => {
            cursorFollower.classList.add("hovering");
        });
        el.addEventListener("mouseleave", () => {
            cursorFollower.classList.remove("hovering");
        });
    });

});



// =====================================================
// CARD MOUSE GLOW EFFECT
// =====================================================

ready(() => {

    if (isTouchDevice() || prefersReducedMotion()) return;

    const glowCards = document.querySelectorAll(".card-glow");

    glowCards.forEach((card) => {
        card.addEventListener("mousemove", (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            // Calculate position as percentage
            const xPercent = (x / rect.width) * 100;
            const yPercent = (y / rect.height) * 100;

            // Set CSS variables
            card.style.setProperty("--glow-x", xPercent + "%");
            card.style.setProperty("--glow-y", yPercent + "%");

            // Create radial glow effect
            const glow = card.querySelector(".card-glow-inner") || null;
        });

        // Optional: clean up glow on mouse leave
        card.addEventListener("mouseleave", () => {
            card.style.removeProperty("--glow-x");
            card.style.removeProperty("--glow-y");
        });
    });

});



// =====================================================
// MOUSE PARALLAX (Lightweight)
// =====================================================

ready(() => {

    if (isTouchDevice() || prefersReducedMotion()) return;

    const parallaxElements = document.querySelectorAll("[data-parallax]");

    if (!parallaxElements.length) return;

    let mouseX = 0;
    let mouseY = 0;

    document.addEventListener("mousemove", (e) => {
        mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
        mouseY = (e.clientY / window.innerHeight - 0.5) * 2;

        parallaxElements.forEach((el) => {
            const depth = parseFloat(el.dataset.parallax) || 0.05;
            const moveX = mouseX * depth * 20;
            const moveY = mouseY * depth * 20;
            el.style.transform = `translate(${moveX}px, ${moveY}px)`;
        });
    });

    // Reset on mouse leave
    document.addEventListener("mouseleave", () => {
        parallaxElements.forEach((el) => {
            el.style.transform = "translate(0, 0)";
        });
    });

});



// =====================================================
// SECTION SEPARATION DIVIDERS
// =====================================================

// Add subtle divider lines between sections for visual continuity
ready(() => {

    const sections = document.querySelectorAll("section");
    sections.forEach((section, index) => {
        if (index === 0) return; // Skip first section (hero)

        const divider = document.createElement("div");
        divider.className = "section-divider";
        divider.innerHTML = '<div class="divider-glow"></div>';
        section.parentNode.insertBefore(divider, section);
    });

});



// =====================================================
// STAT NUMBER COUNT ANIMATION
// =====================================================

ready(() => {

    const statNumbers = document.querySelectorAll(".stat-number");

    // Add animation styles
    statNumbers.forEach((num) => {
        num.style.opacity = "0";
        num.style.transform = "translateY(20px)";
        num.style.transition = "opacity .5s ease, transform .5s ease";
    });

    // Observer for stats
    const statsSection = document.querySelector(".stats");
    if (statsSection) {
        const statsObserver = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    const numbers = entry.target.querySelectorAll(".stat-number");
                    numbers.forEach((num, i) => {
                        setTimeout(() => {
                            num.style.opacity = "1";
                            num.style.transform = "translateY(0)";
                        }, i * 150);
                    });
                    statsObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.3 });

        statsObserver.observe(statsSection);
    }

});



// =====================================================
// SOCIAL ICON TOOLTIP DATA
// =====================================================

ready(() => {

    const socialIcons = document.querySelectorAll(".social-icons a, .footer-icons a");

    socialIcons.forEach((icon) => {
        const tooltipText = icon.querySelector("i").className.includes("github")
            ? "GitHub"
            : icon.querySelector("i").className.includes("linkedin")
                ? "LinkedIn"
                : "Email";

        // Set tooltip via dataset (CSS will display it)
        icon.setAttribute("data-tooltip", tooltipText);
    });

});



// =====================================================
// SMOOTH PAGE LOAD
// =====================================================

ready(() => {

    document.body.style.opacity = "1";
    document.body.style.transition = "opacity .4s ease";

});



// =====================================================
// CONSOLE MESSAGE
// =====================================================

console.log(
    "%cWelcome to Muhammad Zamad Qureshi's Portfolio",
    "color:#2563eb;font-size:18px;font-weight:bold;"
);
// =====================================================
// BACK TO TOP BUTTON
// =====================================================

ready(() => {

    const backToTop = document.getElementById("backToTop");

    if (!backToTop) return;

    function toggleBackToTop() {

        if (window.scrollY > 500) {
            backToTop.classList.add("show");
        } else {
            backToTop.classList.remove("show");
        }

    }

    window.addEventListener("scroll", toggleBackToTop);

    toggleBackToTop();

});
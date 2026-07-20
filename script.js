// =====================================================
// PORTFOLIO JAVASCRIPT
// Muhammad Zamad Qureshi
// =====================================================



// =====================================================
// DARK MODE
// =====================================================

const darkModeBtn = document.getElementById("darkModeBtn");

// Load saved theme
if (localStorage.getItem("theme") === "dark") {

    document.body.classList.add("dark-mode");

    darkModeBtn.textContent = "☀️";

}

darkModeBtn.addEventListener("click", () => {

    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {

        darkModeBtn.textContent = "☀️";

        localStorage.setItem("theme", "dark");

    }

    else {

        darkModeBtn.textContent = "🌙";

        localStorage.setItem("theme", "light");

    }

});



// =====================================================
// RANDOM JOKE API
// =====================================================

const jokeBtn = document.getElementById("jokeBtn");

const joke = document.getElementById("joke");

async function loadJoke() {

    joke.innerHTML = "Loading joke... 😂";

    try {

        const response = await fetch(
            "https://official-joke-api.appspot.com/random_joke"
        );

        const data = await response.json();

        joke.innerHTML = `
            <strong>${data.setup}</strong>
            <br><br>
            ${data.punchline}
        `;

    }

    catch (error) {

        joke.textContent =
            "Unable to fetch a joke. Please try again.";

        console.error(error);

    }

}

jokeBtn.addEventListener("click", loadJoke);



// =====================================================
// FADE-IN ANIMATION
// =====================================================

const fadeElements = document.querySelectorAll(".fade");

const observer = new IntersectionObserver(

    (entries) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {

                entry.target.classList.add("show");

            }

        });

    },

    {

        threshold: 0.20

    }

);

fadeElements.forEach((element) => {

    observer.observe(element);

});



// =====================================================
// ACTIVE NAVIGATION LINK
// =====================================================

const sections = document.querySelectorAll("section");

const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach((section) => {

        const sectionTop = section.offsetTop - 150;

        const sectionHeight = section.clientHeight;

        if (pageYOffset >= sectionTop) {

            current = section.getAttribute("id");

        }

    });

    navLinks.forEach((link) => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {

            link.classList.add("active");

        }

    });

});



// =====================================================
// SMOOTH PAGE LOADED EFFECT
// =====================================================

window.addEventListener("load", () => {

    document.body.style.opacity = "1";

});



// =====================================================
// CONSOLE MESSAGE
// =====================================================

console.log(

    "%cWelcome to Muhammad Zamad Qureshi's Portfolio",

    "color:#2563eb;font-size:18px;font-weight:bold;"

);
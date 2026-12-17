// Respect visitors who turned off motion on their device
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// 1. Light up the order steps one by one
const flow = document.querySelector(".flow");
if (flow && !reduceMotion) {
    flow.classList.add("animate");
    flow.querySelectorAll("li").forEach((step, index) => {
        setTimeout(() => step.classList.add("done"), 500 + index * 700);
    });
}

// 2. Underline the menu link for the section on screen
const links = document.querySelectorAll(".nav-link");
const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        links.forEach((link) => {
            const active = link.getAttribute("href") === "#" + entry.target.id;
            link.classList.toggle("current", active);
        });
    });
}, {
    rootMargin: "-40% 0px -55% 0px"
});
document.querySelectorAll("main section").forEach((section) => observer.observe(section));

// 3. Close the mobile menu after a link is tapped
const menu = document.querySelector("#menu");
links.forEach((link) => link.addEventListener("click", () => {
    if (menu.classList.contains("show")) bootstrap.Collapse.getOrCreateInstance(menu).hide();
}));

// 4. Show a clear return-to-top control after scrolling past the hero
const backToTop = document.querySelector(".back-to-top");
if (backToTop) {
    window.addEventListener("scroll", () => {
        backToTop.classList.toggle("visible", window.scrollY > 600);
    }, {
        passive: true
    });
}

// 5. Reveal cards as they enter the viewport
const revealTargets = document.querySelectorAll(".service-card, .project-card, .tool-card, .experience-item");
if (!reduceMotion && "IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add("reveal");
            entry.target.classList.add("visible");
            revealObserver.unobserve(entry.target);
        });
    }, {
        threshold: 0.15
    });
    revealTargets.forEach((target) => {
        target.classList.add("reveal");
        revealObserver.observe(target);
    });
}

// 6. Show reading progress as the visitor moves through the page
const progress = document.querySelector(".scroll-progress");
if (progress) {
    const updateProgress = () => {
        const scrollable = document.documentElement.scrollHeight - window.innerHeight;
        const percent = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
        progress.style.width = `${Math.min(percent, 100)}%`;
    };
    window.addEventListener("scroll", updateProgress, { passive: true });
    updateProgress();
}

// 7. Preview alternate portfolio palettes
const themeButtons = document.querySelectorAll(".theme-option");
const savedTheme = localStorage.getItem("portfolio-theme");
if (savedTheme) {
    document.body.dataset.theme = savedTheme;
    themeButtons.forEach((button) => {
        const active = button.dataset.theme === savedTheme;
        button.classList.toggle("is-active", active);
        button.setAttribute("aria-pressed", String(active));
    });
}

themeButtons.forEach((button) => {
    button.addEventListener("click", () => {
        const theme = button.dataset.theme;
        document.body.dataset.theme = theme;
        localStorage.setItem("portfolio-theme", theme);
        themeButtons.forEach((option) => {
            const active = option === button;
            option.classList.toggle("is-active", active);
            option.setAttribute("aria-pressed", String(active));
        });
    });
});
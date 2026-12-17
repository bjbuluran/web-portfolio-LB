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
}, { rootMargin: "-40% 0px -55% 0px" });
document.querySelectorAll("main section").forEach((section) => observer.observe(section));

// 3. Close the mobile menu after a link is tapped
const menu = document.querySelector("#menu");
links.forEach((link) => link.addEventListener("click", () => {
  if (menu.classList.contains("show")) bootstrap.Collapse.getOrCreateInstance(menu).hide();
}));

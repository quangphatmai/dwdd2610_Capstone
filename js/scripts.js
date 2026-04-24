console.log("Hello World!");

const hamburgerButton = document.querySelector(".hamburger-button");
const navLinks = document.querySelector(".nav-links");

hamburgerButton.addEventListener("click", () => {
    hamburgerButton.classList.toggle("open");
    navLinks.classList.toggle("open");
})
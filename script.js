const menuBtn = document.getElementById("menu-btn");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});

document.querySelector("form").addEventListener("submit", function(e) {
    e.preventDefault();

    alert("Thank you! Your message has been sent.");

    this.reset();
});
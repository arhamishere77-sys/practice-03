const menuBtn = document.getElementById("menuBtn");
const navMenu = document.getElementById("navMenu");

menuBtn.addEventListener("click", () => {

    const open = navMenu.classList.toggle("open");

    menuBtn.setAttribute("aria-expanded", open);

    menuBtn.setAttribute(
        "aria-label",
        open ? "Close menu" : "Open menu"
    );

    menuBtn.textContent = open ? "×" : "☰";

});

document.querySelectorAll(".nav-menu a").forEach((link) => {

    link.addEventListener("click", () => {

        navMenu.classList.remove("open");

        menuBtn.setAttribute("aria-expanded", "false");

        menuBtn.setAttribute("aria-label", "Open menu");

        menuBtn.textContent = "☰";

    });

});

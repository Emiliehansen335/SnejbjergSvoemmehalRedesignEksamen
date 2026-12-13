/* ===== BURGERMENU ===== */

const burger = document.querySelector(".burger");
const nav = document.querySelector("#main-nav");

burger.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    burger.setAttribute("aria-expanded", isOpen);
});


/* ===== AKTIV NAVIGATION ===== */

const currentPage = window.location.pathname.split("/").pop();
const links = document.querySelectorAll("#main-nav a");

links.forEach(link => {

    if (link.getAttribute("href") === currentPage) {
        link.classList.add("aktiv");
        link.setAttribute("aria-current", "page");
    }

    // Om os skal også være aktiv på Kontakt os og Sikkerhed
    if (currentPage === "kontaktOs.html" ||
        currentPage === "sikkerhed.html") {

        if (link.getAttribute("href") === "omOs.html") {
            link.classList.add("aktiv");
        }

    }

});
/* Optimering af koden med hjælp fra Chatgpt og Copilot */
/* ===== INDLÆS NAVIGATION ===== */

fetch("navigation/navigation.html")
    .then(response => response.text())
    .then(data => {

        document.getElementById("navigation").innerHTML = data;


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

            // Fjern tidligere aktive markeringer
            link.classList.remove("aktiv");
            link.removeAttribute("aria-current");

            // Markér den aktuelle side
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

    });
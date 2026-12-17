/* Optimering af koden med hjælp fra Chatgpt og Copilot */
fetch("footer/footer.html")
    .then(response => response.text())
    .then(data => {
        document.getElementById("footer").innerHTML = data;
    });
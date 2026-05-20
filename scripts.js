window.addEventListener("DOMContentLoaded", function () {

    function mostrarSalutacio() {
        const salutacio = document.getElementById("salutacio");

        if (salutacio) {
            salutacio.textContent = "Hola! Aquesta funció funciona correctament.";
        }
    }

    function canviarText() {
        const text = document.getElementById("text");

        if (text) {
            text.textContent = "Ara el text ha canviat amb JavaScript.";
        }
    }

    function numeroRandom() {
        const random = document.getElementById("random");

        if (random) {
            const numero = Math.floor(Math.random() * 100);
            random.textContent = "Número aleatori: " + numero;
        }
    }

    function mostrarNom() {
        const inputNom = document.getElementById("nomUsuari");
        const resultatNom = document.getElementById("resultatNom");

        if (!inputNom || !resultatNom) return;

        const nom = inputNom.value.trim();

        resultatNom.textContent = nom
            ? "Hola " + nom
            : "Si us plau, escriu un nom.";
    }

    function colorAleatori() {
        const r = Math.floor(Math.random() * 256);
        const g = Math.floor(Math.random() * 256);
        const b = Math.floor(Math.random() * 256);

        document.body.style.backgroundColor = `rgb(${r}, ${g}, ${b})`;
    }

    document.getElementById("botoSalutacio")?.addEventListener("click", mostrarSalutacio);
    document.getElementById("botoText")?.addEventListener("click", canviarText);
    document.getElementById("botoRandom")?.addEventListener("click", numeroRandom);
    document.getElementById("botoNom")?.addEventListener("click", mostrarNom);
    document.getElementById("botoColor")?.addEventListener("click", colorAleatori);

});
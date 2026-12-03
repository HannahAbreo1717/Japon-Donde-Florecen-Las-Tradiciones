// Funciones sencillas para el carrusel y el saludo del sitio.
document.addEventListener("DOMContentLoaded", function () {
    const idioma = document.documentElement.lang.toLowerCase().startsWith("en") ? "en" : "es";
    const texto = idioma === "en";

    // Saludo localizado según la hora del dispositivo del visitante.
    const saludo = document.getElementById("saludo");
    if (saludo) {
        const hora = new Date().getHours();
        let momento;
        if (hora >= 5 && hora < 12) momento = texto ? "Good morning" : "Buenos días";
        else if (hora >= 12 && hora < 19) momento = texto ? "Good afternoon" : "Buenas tardes";
        else momento = texto ? "Good evening" : "Buenas noches";
        saludo.textContent = texto
            ? `${momento}, welcome to Kyoto.`
            : `${momento}, bienvenido a Kioto.`;
    }

    // El menú se abre explícitamente y se cierra al elegir, salir o pulsar Escape.
    const botonMenu = document.querySelector(".menu-toggle");
    const navegacion = document.querySelector("#menu-principal");
    if (botonMenu && navegacion) {
        function mostrarMenu(abierto) {
            navegacion.classList.toggle("menu-abierto", abierto);
            botonMenu.setAttribute("aria-expanded", String(abierto));
        }

        botonMenu.addEventListener("click", function () {
            mostrarMenu(botonMenu.getAttribute("aria-expanded") !== "true");
        });
        navegacion.querySelectorAll("a").forEach(function (enlace) {
            enlace.addEventListener("click", function () { mostrarMenu(false); });
        });
        document.addEventListener("keydown", function (evento) {
            if (evento.key === "Escape" && botonMenu.getAttribute("aria-expanded") === "true") {
                mostrarMenu(false);
                botonMenu.focus();
            }
        });
        document.addEventListener("click", function (evento) {
            if (!navegacion.contains(evento.target) && !botonMenu.contains(evento.target)) {
                mostrarMenu(false);
            }
        });
    }

    // El carrusel utiliza las imágenes disponibles en el proyecto.
    const carrusel = document.querySelector(".carrusel");
    if (carrusel) {
        const imagen = carrusel.querySelector("[data-slide-image]");
        const indicadores = carrusel.querySelector(".carrusel-indicadores");
        const base = texto ? "../images/" : "images/";
        const diapositivas = [
            { archivo: "inicio.jpg", es: "Gastronomía tradicional de Kioto", en: "Traditional Kyoto cuisine" },
            { archivo: "kyo-kaiseki.jpg", es: "Kyo-kaiseki, cocina tradicional de Kioto", en: "Kyo-kaiseki, traditional Kyoto cuisine" },
            { archivo: "yudofu.jpg", es: "Yudofu, preparación tradicional de tofu", en: "Yudofu, traditional tofu preparation" },
            { archivo: "kyo-yasai.jpg", es: "Kyo-yasai, verduras tradicionales de Kioto", en: "Kyo-yasai, traditional Kyoto vegetables" },
            { archivo: "yuba.jpg", es: "Yuba, alimento tradicional de Kioto", en: "Yuba, traditional Kyoto food" },
            { archivo: "kyo-gashi.jpg", es: "Kyo-gashi, dulces tradicionales de Kioto", en: "Kyo-gashi, traditional Kyoto sweets" }
        ];
        let actual = 0;
        let temporizador;

        function mostrarDiapositiva(indice) {
            actual = (indice + diapositivas.length) % diapositivas.length;
            imagen.style.opacity = "0.35";
            window.setTimeout(function () {
                imagen.src = base + diapositivas[actual].archivo;
                imagen.alt = diapositivas[actual][idioma];
                imagen.style.opacity = "1";
            }, 120);
            indicadores.querySelectorAll("button").forEach(function (punto, posicion) {
                punto.setAttribute("aria-current", String(posicion === actual));
            });
        }
        diapositivas.forEach(function (_, indice) {
            const punto = document.createElement("button");
            punto.type = "button";
            punto.setAttribute("aria-label", texto ? `Show image ${indice + 1}` : `Mostrar imagen ${indice + 1}`);
            punto.addEventListener("click", function () { mostrarDiapositiva(indice); reiniciarTemporizador(); });
            indicadores.appendChild(punto);
        });
        function reiniciarTemporizador() {
            window.clearInterval(temporizador);
            temporizador = window.setInterval(function () { mostrarDiapositiva(actual + 1); }, 5000);
        }
        carrusel.querySelector(".anterior").addEventListener("click", function () { mostrarDiapositiva(actual - 1); reiniciarTemporizador(); });
        carrusel.querySelector(".siguiente").addEventListener("click", function () { mostrarDiapositiva(actual + 1); reiniciarTemporizador(); });
        carrusel.addEventListener("mouseenter", function () { window.clearInterval(temporizador); });
        carrusel.addEventListener("mouseleave", reiniciarTemporizador);
        carrusel.addEventListener("focusin", function () { window.clearInterval(temporizador); });
        carrusel.addEventListener("focusout", reiniciarTemporizador);
        mostrarDiapositiva(0);
        reiniciarTemporizador();
    }
});

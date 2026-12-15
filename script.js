document.addEventListener("DOMContentLoaded", function () {

    const contador = document.getElementById("contador-alumnos");

    const numeroFinal = 15000;
    const duracion = 5000; // 5 segundos

    let iniciado = false;

    function animarContador() {

        if (iniciado) return;

        iniciado = true;

        const inicio = performance.now();

        function actualizar(tiempoActual) {

            const transcurrido = tiempoActual - inicio;

            const progreso = Math.min(
                transcurrido / duracion,
                1
            );

            const numeroActual = Math.floor(
                progreso * numeroFinal
            );

            contador.textContent =
                "+" + numeroActual.toLocaleString("es-PE");

            if (progreso < 1) {
                requestAnimationFrame(actualizar);
            } else {
                contador.textContent = "+15,000";
            }
        }

        requestAnimationFrame(actualizar);
    }

    // Activar cuando el contador sea visible

    const observador = new IntersectionObserver(
        function (entradas) {

            if (entradas[0].isIntersecting) {
                animarContador();
                observador.disconnect();
            }

        },
        {
            threshold: 0.8
        }
    );

    if (contador) {
        observador.observe(contador);
    }

});



/* MENU RESPONSIVE PARTNERS */

document.addEventListener("DOMContentLoaded", function () {

    const boton = document.getElementById("menu-toggle");

    const menu = document.getElementById("menu-principal");

    if (!boton || !menu) return;

    function cambiarMenu(abierto) {

        menu.classList.toggle("activo", abierto);

        boton.textContent = abierto ? "✕" : "☰";

        boton.setAttribute("aria-expanded", String(abierto));

        boton.setAttribute(
            "aria-label",
            abierto ? "Cerrar menú" : "Abrir menú"
        );

    }

    boton.addEventListener("click", function () {

        cambiarMenu(!menu.classList.contains("activo"));

    });

    menu.querySelectorAll("a").forEach(function (enlace) {

        enlace.addEventListener("click", function () {

            cambiarMenu(false);

        });

    });

    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape") {

            cambiarMenu(false);

        }

    });

    window.addEventListener("resize", function () {

        if (window.innerWidth > 1024) {

            cambiarMenu(false);

        }

    });

});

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

/* =========================================
   MENU RESPONSIVE - PARTNERS
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    const botonMenu =
        document.getElementById("menu-toggle");

    const menu =
        document.getElementById("menu-principal");

    if (!botonMenu || !menu) return;

    const icono = botonMenu.querySelector("i");


    // ABRIR O CERRAR MENU

    function cambiarMenu(abierto) {

        menu.classList.toggle("activo", abierto);

        botonMenu.setAttribute(
            "aria-expanded",
            String(abierto)
        );

        botonMenu.setAttribute(
            "aria-label",
            abierto ? "Cerrar menú" : "Abrir menú"
        );

        if (icono) {

            icono.classList.toggle("bi-list", !abierto);

            icono.classList.toggle("bi-x-lg", abierto);

        }

    }


    // CLICK EN EL BOTON

    botonMenu.addEventListener("click", function () {

        cambiarMenu(
            !menu.classList.contains("activo")
        );

    });


    // CERRAR AL SELECCIONAR UNA PAGINA

    menu.querySelectorAll("a").forEach(function (enlace) {

        enlace.addEventListener("click", function () {

            cambiarMenu(false);

        });

    });


    // CERRAR AL HACER CLICK FUERA

    document.addEventListener("click", function (event) {

        if (!menu.contains(event.target) &&
            !botonMenu.contains(event.target)) {

            cambiarMenu(false);

        }

    });


    // CERRAR CON LA TECLA ESCAPE

    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape" &&
            menu.classList.contains("activo")) {

            cambiarMenu(false);

            botonMenu.focus();

        }

    });


    // RESTABLECER EN COMPUTADORAS

    window.addEventListener("resize", function () {

        if (window.innerWidth > 1024) {

            cambiarMenu(false);

        }

    });

});

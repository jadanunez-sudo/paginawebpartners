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
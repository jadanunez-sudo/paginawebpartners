
/* =========================================
   ESCUELA DE MANEJO PARTNERS
   ARCHIVO: clases-manejo.js
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    // WHATSAPP DE PARTNERS

    const numeroWhatsApp = "51969398873";


    /* =====================================
       FUNCION GENERAL DE WHATSAPP
    ===================================== */

    function abrirWhatsApp(mensaje) {

        const url =
            "https://wa.me/" +
            numeroWhatsApp +
            "?text=" +
            encodeURIComponent(mensaje);

        window.location.href = url;

    }


    /* =====================================
       BOTONES DE LOS CINCO PAQUETES
    ===================================== */

    const botonesPaquetes = document.querySelectorAll(
        "[data-paquete]"
    );

    botonesPaquetes.forEach(function (boton) {

        boton.addEventListener("click", function () {

            const paquete = this.dataset.paquete;

            const mensaje =

                "Hola, Escuela de Manejo PARTNERS.\n\n" +

                "Estoy interesado en el siguiente paquete:\n\n" +

                "*" + paquete + "*\n\n" +

                "Deseo recibir información sobre los requisitos, " +

                "horarios y disponibilidad.\n\n" +

                "Gracias por su atención.";

            abrirWhatsApp(mensaje);

        });

    });


    /* =====================================
       PRACTICAS EN CIRCUITO ALTERNO
    ===================================== */

    const botonAlterno =
        document.getElementById("boton-alterno");

    const horasAlterno =
        document.getElementById("horas-alterno");


    if (botonAlterno && horasAlterno) {

        botonAlterno.addEventListener("click", function () {

            const seleccion = horasAlterno.value;

            const mensaje =

                "Hola, Escuela de Manejo PARTNERS.\n\n" +

                "Deseo contratar prácticas de manejo.\n\n" +

                "*Circuito:* Alterno\n" +

                "*Lugar:* MARBAL o CONDUCAR\n" +

                "*Paquete:* " + seleccion + "\n\n" +

                "Deseo conocer los horarios disponibles " +

                "y cómo realizar mi reserva.";

            abrirWhatsApp(mensaje);

        });

    }


    /* =====================================
       PRACTICAS EN CIRCUITO OFICIAL
    ===================================== */

    const botonOficial =
        document.getElementById("boton-oficial");

    const vueltasOficial =
        document.getElementById("vueltas-oficial");


    if (botonOficial && vueltasOficial) {

        botonOficial.addEventListener("click", function () {

            const seleccion = vueltasOficial.value;

            const mensaje =

                "Hola, Escuela de Manejo PARTNERS.\n\n" +

                "Deseo contratar prácticas de manejo.\n\n" +

                "*Circuito:* Oficial\n" +

                "*Lugar:* MARBAL o CONDUCAR\n" +

                "*Paquete:* " + seleccion + "\n\n" +

                "Deseo conocer los horarios disponibles " +

                "y cómo realizar mi reserva.";

            abrirWhatsApp(mensaje);

        });

    }


    /* =====================================
       FORMULARIO DE SOLICITUD DE CITA
    ===================================== */

    const formulario =
        document.getElementById("form-cita-manejo");

    if (!formulario) return;


    // CAMPOS DEL FORMULARIO

    const campoNombre =
        document.getElementById("cita-nombre");

    const campoTelefono =
        document.getElementById("cita-telefono");

    const campoCorreo =
        document.getElementById("cita-correo");

    const campoPaquete =
        document.getElementById("cita-paquete");

    const campoMensaje =
        document.getElementById("cita-mensaje");

    const campoError =
        document.getElementById("cita-error");


    /* =====================================
       PERMITIR SOLO NUMEROS EN EL TELEFONO
    ===================================== */

    campoTelefono.addEventListener("input", function () {

        this.value = this.value
            .replace(/[^0-9]/g, "")
            .slice(0, 9);

    });


    /* =====================================
       MOSTRAR ERRORES
    ===================================== */

    function mostrarError(mensaje) {

        campoError.textContent = mensaje;

        campoError.hidden = false;

    }


    /* =====================================
       PROCESAR FORMULARIO
    ===================================== */

    formulario.addEventListener("submit", function (event) {

        event.preventDefault();

        campoError.hidden = true;

        campoError.textContent = "";


        // OBTENER DATOS

        const nombre =
            campoNombre.value.trim();

        const telefono =
            campoTelefono.value.trim();

        const correo =
            campoCorreo.value.trim();

        const paquete =
            campoPaquete.value;

        const consulta =
            campoMensaje.value.trim();


        /* =================================
           VALIDACIONES
        ================================= */

        if (nombre.length < 3) {

            mostrarError(
                "Ingresa tus nombres y apellidos."
            );

            campoNombre.focus();

            return;

        }


        if (!/^9[0-9]{8}$/.test(telefono)) {

            mostrarError(
                "Ingresa un celular válido de 9 dígitos."
            );

            campoTelefono.focus();

            return;

        }


        if (!campoCorreo.validity.valid ||
            correo === "") {

            mostrarError(
                "Ingresa un correo electrónico válido."
            );

            campoCorreo.focus();

            return;

        }


        if (paquete === "") {

            mostrarError(
                "Selecciona el paquete de tu interés."
            );

            campoPaquete.focus();

            return;

        }


        if (consulta.length < 3) {

            mostrarError(
                "Escribe tu mensaje o consulta."
            );

            campoMensaje.focus();

            return;

        }


        /* =================================
           CREAR MENSAJE DE WHATSAPP
        ================================= */

        const mensajeWhatsApp =

            "Hola, Escuela de Manejo PARTNERS.\n\n" +

            "*SOLICITUD DE CITA*\n\n" +

            "Deseo recibir información y coordinar una cita.\n\n" +

            "*Nombre:* " + nombre + "\n" +

            "*Teléfono:* " + telefono + "\n" +

            "*Correo:* " + correo + "\n" +

            "*Paquete de interés:* " + paquete + "\n\n" +

            "*Mensaje:*\n" + consulta + "\n\n" +

            "Gracias por su atención.";


        // ABRIR WHATSAPP

        abrirWhatsApp(mensajeWhatsApp);

    });

});

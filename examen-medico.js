
/* =========================================
   ESCUELA DE MANEJO PARTNERS
   ARCHIVO: examen-medico.js
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    // WHATSAPP DE PARTNERS

    const numeroWhatsApp = "51969398873";


    // OBTENER FORMULARIO

    const formulario =
        document.getElementById("form-medico");

    if (!formulario) return;


    /* =====================================
       CAMPOS DEL FORMULARIO
    ===================================== */

    const campoNombre =
        document.getElementById("medico-nombre");

    const campoTelefono =
        document.getElementById("medico-telefono");

    const campoCorreo =
        document.getElementById("medico-correo");

    const campoTramite =
        document.getElementById("medico-tramite");

    const campoDistrito =
        document.getElementById("medico-distrito");

    const campoMensaje =
        document.getElementById("medico-mensaje");

    const campoError =
        document.getElementById("medico-error");


    /* =====================================
       PERMITIR SOLO NUMEROS EN EL TELEFONO
    ===================================== */

    campoTelefono.addEventListener("input", function () {

        this.value = this.value
            .replace(/[^0-9]/g, "")
            .slice(0, 9);

    });


    /* =====================================
       MOSTRAR MENSAJE DE ERROR
    ===================================== */

    function mostrarError(mensaje, campo) {

        campoError.textContent = mensaje;

        campoError.hidden = false;

        if (campo) {
            campo.focus();
        }

    }


    /* =====================================
       PROCESAR FORMULARIO
    ===================================== */

    formulario.addEventListener("submit", function (event) {

        event.preventDefault();


        // LIMPIAR ERRORES

        campoError.hidden = true;

        campoError.textContent = "";


        // OBTENER DATOS

        const nombre =
            campoNombre.value.trim();

        const telefono =
            campoTelefono.value.trim();

        const correo =
            campoCorreo.value.trim();

        const tramite =
            campoTramite.value;

        const distrito =
            campoDistrito.value.trim();

        const mensaje =
            campoMensaje.value.trim();


        /* =================================
           VALIDAR NOMBRE
        ================================= */

        if (nombre.length < 3) {

            mostrarError(
                "Ingresa tus nombres y apellidos.",
                campoNombre
            );

            return;

        }


        /* =================================
           VALIDAR TELEFONO
        ================================= */

        if (!/^9[0-9]{8}$/.test(telefono)) {

            mostrarError(
                "Ingresa un celular válido de 9 dígitos.",
                campoTelefono
            );

            return;

        }


        /* =================================
           VALIDAR CORREO
        ================================= */

        if (!campoCorreo.validity.valid ||
            correo === "") {

            mostrarError(
                "Ingresa un correo electrónico válido.",
                campoCorreo
            );

            return;

        }


        /* =================================
           VALIDAR TRAMITE
        ================================= */

        if (tramite === "") {

            mostrarError(
                "Selecciona el tipo de trámite.",
                campoTramite
            );

            return;

        }


        /* =================================
           VALIDAR DISTRITO
        ================================= */

        if (distrito.length < 2) {

            mostrarError(
                "Ingresa el distrito donde resides.",
                campoDistrito
            );

            return;

        }


        /* =================================
           CREAR MENSAJE DE WHATSAPP
        ================================= */

        const mensajeWhatsApp =

            "Hola, Escuela de Manejo PARTNERS.\n\n" +

            "*SOLICITUD DE CITA - EXAMEN MÉDICO*\n\n" +

            "Deseo solicitar información para realizar " +

            "mi examen médico en una sede cercana.\n\n" +

            "*SERVICIO SOLICITADO*\n\n" +

            "*Examen médico:* Desde S/ 130\n" +

            "*Tipo de trámite:* " + tramite + "\n\n" +

            "*DATOS DEL CLIENTE*\n\n" +

            "*Nombre:* " + nombre + "\n" +

            "*Teléfono:* " + telefono + "\n" +

            "*Correo:* " + correo + "\n" +

            "*Distrito:* " + distrito + "\n\n" +

            "*Consulta:*\n" +

            (mensaje || "Deseo conocer los horarios disponibles.") +

            "\n\n" +

            "Por favor, indíquenme la sede más cercana, " +

            "los requisitos y el precio correspondiente.\n\n" +

            "Gracias por su atención.";


        /* =================================
           CREAR ENLACE DE WHATSAPP
        ================================= */

        const urlWhatsApp =

            "https://wa.me/" +

            numeroWhatsApp +

            "?text=" +

            encodeURIComponent(mensajeWhatsApp);


        /* =================================
           ABRIR WHATSAPP
        ================================= */

        window.location.href = urlWhatsApp;

    });

});


/* =========================================
   ESCUELA DE MANEJO PARTNERS
   ARCHIVO: sensibilizacion.js
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    // NUMERO DE WHATSAPP DE PARTNERS

    const numeroWhatsApp = "51969398873";


    // OBTENER FORMULARIO

    const formulario =
        document.getElementById("form-sensibilizacion");


    // VERIFICAR QUE EXISTA

    if (!formulario) return;


    /* =====================================
       CAMPOS DEL FORMULARIO
    ===================================== */

    const campoNombre =
        document.getElementById("sensibilizacion-nombre");

    const campoTelefono =
        document.getElementById("sensibilizacion-telefono");

    const campoCorreo =
        document.getElementById("sensibilizacion-correo");

    const campoMensaje =
        document.getElementById("sensibilizacion-mensaje");

    const campoError =
        document.getElementById("sensibilizacion-error");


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

    function mostrarError(mensaje) {

        campoError.textContent = mensaje;

        campoError.hidden = false;

    }


    /* =====================================
       ENVIAR FORMULARIO
    ===================================== */

    formulario.addEventListener("submit", function (event) {

        // EVITAR RECARGAR LA PAGINA

        event.preventDefault();


        // LIMPIAR ERRORES

        campoError.hidden = true;

        campoError.textContent = "";


        // OBTENER LOS DATOS

        const nombre =
            campoNombre.value.trim();

        const telefono =
            campoTelefono.value.trim();

        const correo =
            campoCorreo.value.trim();

        const mensaje =
            campoMensaje.value.trim();


        /* =================================
           VALIDAR NOMBRE
        ================================= */

        if (nombre.length < 3) {

            mostrarError(
                "Por favor, ingresa tus nombres y apellidos."
            );

            campoNombre.focus();

            return;

        }


        /* =================================
           VALIDAR TELEFONO
        ================================= */

        if (!/^9[0-9]{8}$/.test(telefono)) {

            mostrarError(
                "Ingresa un número de celular válido de 9 dígitos."
            );

            campoTelefono.focus();

            return;

        }


        /* =================================
           VALIDAR CORREO
        ================================= */

        if (!campoCorreo.validity.valid ||
            correo === "") {

            mostrarError(
                "Ingresa un correo electrónico válido."
            );

            campoCorreo.focus();

            return;

        }


        /* =================================
           VALIDAR MENSAJE
        ================================= */

        if (mensaje.length < 3) {

            mostrarError(
                "Por favor, escribe tu consulta."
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

            "Estoy interesado en el curso Cambiemos " +

            "de Actitud o Sensibilización.\n\n" +

            "*INFORMACIÓN DEL CURSO*\n" +

            "*Precio:* S/ 100\n" +

            "*Duración:* 5 horas en un día\n\n" +

            "*DATOS DEL CLIENTE*\n\n" +

            "*Nombre:* " + nombre + "\n" +

            "*Teléfono:* " + telefono + "\n" +

            "*Correo:* " + correo + "\n\n" +

            "*Consulta:*\n" + mensaje + "\n\n" +

            "Deseo conocer los requisitos y horarios disponibles.\n\n" +

            "Gracias por su atención.";


        /* =================================
           CREAR ENLACE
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

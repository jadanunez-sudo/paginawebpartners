
/* =========================================
   ESCUELA DE MANEJO PARTNERS
   ARCHIVO: moto-mototaxi.js
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    // NUMERO DE WHATSAPP DE PARTNERS

    const numeroWhatsApp = "51969398873";


    // OBTENER FORMULARIO

    const formulario =
        document.getElementById("form-moto");


    // VERIFICAR QUE EXISTA

    if (!formulario) return;


    /* =====================================
       CAMPOS DEL FORMULARIO
    ===================================== */

    const campoNombre =
        document.getElementById("moto-nombre");

    const campoTelefono =
        document.getElementById("moto-telefono");

    const campoCorreo =
        document.getElementById("moto-correo");

    const campoLicencia =
        document.getElementById("moto-licencia");

    const campoMensaje =
        document.getElementById("moto-mensaje");

    const campoError =
        document.getElementById("moto-error");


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

        // EVITAR RECARGAR LA PAGINA

        event.preventDefault();


        // LIMPIAR ERRORES ANTERIORES

        campoError.hidden = true;

        campoError.textContent = "";


        // OBTENER DATOS

        const nombre =
            campoNombre.value.trim();

        const telefono =
            campoTelefono.value.trim();

        const correo =
            campoCorreo.value.trim();

        const licencia =
            campoLicencia.value;

        const mensaje =
            campoMensaje.value.trim();


        /* =================================
           VALIDAR NOMBRE
        ================================= */

        if (nombre.length < 3) {

            mostrarError(
                "Ingresa tus nombres y apellidos."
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
           VALIDAR SERVICIO
        ================================= */

        if (licencia === "") {

            mostrarError(
                "Selecciona un servicio de interés."
            );

            campoLicencia.focus();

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

            "Deseo recibir información sobre " +

            "licencias de moto y mototaxi.\n\n" +

            "*SERVICIO DE INTERÉS*\n\n" +

            "*" + licencia + "*\n\n" +

            "*DATOS DEL CLIENTE*\n\n" +

            "*Nombre:* " + nombre + "\n" +

            "*Teléfono:* " + telefono + "\n" +

            "*Correo:* " + correo + "\n\n" +

            "*Consulta:*\n" + mensaje + "\n\n" +

            "Deseo conocer los requisitos, tarifas " +

            "y horarios disponibles.\n\n" +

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

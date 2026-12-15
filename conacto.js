
/* =========================================
   ESCUELA DE MANEJO PARTNERS
   ARCHIVO: contacto.js
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    // NUMERO DE WHATSAPP DE LA EMPRESA

    const numeroWhatsApp = "51969398873";


    // FORMULARIO

    const formulario =
        document.getElementById("form-contacto");


    // VERIFICAR QUE EXISTA EL FORMULARIO

    if (!formulario) return;


    // CAMPOS

    const campoNombre =
        document.getElementById("contacto-nombre");

    const campoTelefono =
        document.getElementById("contacto-telefono");

    const campoServicio =
        document.getElementById("contacto-servicio");

    const campoMensaje =
        document.getElementById("contacto-mensaje");

    const campoError =
        document.getElementById("contacto-error");


    /* =====================================
       PERMITIR SOLAMENTE NUMEROS
    ===================================== */

    campoTelefono.addEventListener("input", function () {

        this.value = this.value
            .replace(/[^0-9]/g, "")
            .slice(0, 9);

    });


    /* =====================================
       FUNCION PARA MOSTRAR ERRORES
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


        // LIMPIAR ERRORES ANTERIORES

        campoError.hidden = true;

        campoError.textContent = "";


        // OBTENER LOS DATOS

        const nombre =
            campoNombre.value.trim();

        const telefono =
            campoTelefono.value.trim();

        const servicio =
            campoServicio.value;

        const mensaje =
            campoMensaje.value.trim();


        /* =================================
           VALIDACIONES
        ================================= */

        if (nombre.length < 3) {

            mostrarError(
                "Por favor, ingresa tu nombre completo."
            );

            campoNombre.focus();

            return;

        }


        // VALIDAR CELULAR PERUANO

        if (!/^9[0-9]{8}$/.test(telefono)) {

            mostrarError(
                "Ingresa un número de celular válido de 9 dígitos."
            );

            campoTelefono.focus();

            return;

        }


        // VALIDAR SERVICIO

        if (servicio === "") {

            mostrarError(
                "Selecciona un servicio de interés."
            );

            campoServicio.focus();

            return;

        }


        // VALIDAR MENSAJE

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

            "Me gustaría recibir información sobre sus servicios.\n\n" +

            "*DATOS DEL CLIENTE*\n\n" +

            "*Nombre:* " + nombre + "\n" +

            "*Celular:* " + telefono + "\n" +

            "*Servicio de interés:* " + servicio + "\n\n" +

            "*Consulta:*\n" + mensaje + "\n\n" +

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

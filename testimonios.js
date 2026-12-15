
/* =========================================
   ESCUELA DE MANEJO PARTNERS
   ARCHIVO: testimonios.js
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    // OBTENER TODOS LOS VIDEOS

    const videos = document.querySelectorAll(
        ".testimonio-video video"
    );


    // REPRODUCIR UN SOLO VIDEO A LA VEZ

    videos.forEach(function (videoActual) {

        videoActual.addEventListener("play", function () {

            videos.forEach(function (otroVideo) {

                if (otroVideo !== videoActual) {

                    otroVideo.pause();

                }

            });

        });

    });


    // PAUSAR LOS VIDEOS AL CAMBIAR DE PESTAÑA
    // DEL NAVEGADOR

    document.addEventListener(
        "visibilitychange",
        function () {

            if (document.hidden) {

                videos.forEach(function (video) {

                    video.pause();

                });

            }

        }

    );

});

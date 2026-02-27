$("ul li").css("color", "blue");
// cuarto elemento al final de la lista
$("ul").append("<li>Cuarto elemento agregado dinámicamente</li>");

//Agregamos el botón dinámicamente al final del body
$("#lista").append('<button id="btn-ocultar">Ocultar lista</button>');
//evento para ocultar la lista
$("#btn-ocultar").click(function() {
    //puse el toggle en 0 porque sino no toma la lógica del if con el retardo
    $("ul").toggle(0); 
    //lógica para que diga una cosa si está oculto y otra si se está mostrando
    if ($("ul").is(":visible")) {
            $("#btn-ocultar").text("Ocultar lista");
        } else {
            $("#btn-ocultar").text("Mostrar lista");
        }
});



//animate de jquery
$( "#clickme" ).on( "click", function() {
  $( "#book" ).animate({
    opacity: 0.25,
    left: "+=50",
    height: "toggle"
  }, 5000, function() {
    // Animation complete.
  });
});

//carrusel
$(document).ready(function() {
    $('#miCarrusel').carousel({
        interval: 3000, // Cambia de imagen cada 3 segundos
        pause: "hover"  // Se detiene si el mouse está encima
    });

    // Detectar cuándo cambia la imagen
    $('#miCarrusel').on('slide.bs.carousel', function () {
        console.log("La imagen está cambiando...");
    });
});
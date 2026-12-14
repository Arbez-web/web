// Formulario de reservas de ARBEZ Motorsport.
var formularioReserva = document.getElementById("formulario-reserva");
var fechaRecogida = document.getElementById("fecha-recogida");
var fechaDevolucion = document.getElementById("fecha-devolucion");
var horaRecogida = document.getElementById("hora-recogida");
var horaDevolucion = document.getElementById("hora-devolucion");
var otraOficina = document.getElementById("otra-oficina");
var campoDevolucion = document.getElementById("campo-devolucion");
var lugarDevolucion = document.getElementById("devolucion-lugar");
var mensajeReserva = document.getElementById("mensaje-reserva");
var resultadoReserva = document.getElementById("resultado-reserva");

// La fecha mínima permitida es el día actual.
var hoy = new Date();
var anio = hoy.getFullYear();
var mes = String(hoy.getMonth() + 1).padStart(2, "0");
var dia = String(hoy.getDate()).padStart(2, "0");
var fechaActual = anio + "-" + mes + "-" + dia;

fechaRecogida.min = fechaActual;
fechaDevolucion.min = fechaActual;

// Al cambiar la recogida, evitamos elegir una devolución anterior.
fechaRecogida.addEventListener("change", function () {
    fechaDevolucion.min = fechaRecogida.value;

    if (fechaDevolucion.value < fechaRecogida.value) {
        fechaDevolucion.value = fechaRecogida.value;
    }
});

// Mostramos u ocultamos el selector de otra oficina.
otraOficina.addEventListener("change", function () {
    campoDevolucion.hidden = !otraOficina.checked;
    lugarDevolucion.required = otraOficina.checked;
});

// Comprobamos los datos del formulario.
formularioReserva.addEventListener("submit", function (evento) {
    evento.preventDefault();

    if (fechaDevolucion.value < fechaRecogida.value) {
        mensajeReserva.textContent = "La devolución debe ser el mismo día o después de la recogida.";
        resultadoReserva.hidden = true;
        return;
    }

    if (fechaDevolucion.value === fechaRecogida.value &&
        horaDevolucion.value <= horaRecogida.value) {
        mensajeReserva.textContent = "La hora de devolución debe ser posterior a la de recogida.";
        resultadoReserva.hidden = true;
        return;
    }

    if (otraOficina.checked && lugarDevolucion.value === "") {
        mensajeReserva.textContent = "Selecciona el lugar donde quieres devolver el vehículo.";
        resultadoReserva.hidden = true;
        return;
    }

    var lugarRecogida = document.getElementById("recogida-lugar").value;
    var lugarFinal = lugarRecogida;

    if (otraOficina.checked) {
        lugarFinal = lugarDevolucion.value;
    }

    resultadoReserva.innerHTML = "";
    var titulo = document.createElement("h3");
    titulo.textContent = "RESUMEN DE TU SOLICITUD";

    var texto = document.createElement("p");
    texto.textContent = "Recogida: " + lugarRecogida + " · " +
        fechaRecogida.value + " a las " + horaRecogida.value;

    var textoDevolucion = document.createElement("p");
    textoDevolucion.textContent = "Devolución: " + lugarFinal + " · " +
        fechaDevolucion.value + " a las " + horaDevolucion.value;

    var textoEdad = document.createElement("p");
    textoEdad.textContent = "Edad del conductor: " +
        document.getElementById("edad-conductor").selectedOptions[0].textContent;

    var aviso = document.createElement("p");
    aviso.textContent = "Esta solicitud es una demostración: todavía no se ha realizado ninguna reserva.";

    resultadoReserva.appendChild(titulo);
    resultadoReserva.appendChild(texto);
    resultadoReserva.appendChild(textoDevolucion);
    resultadoReserva.appendChild(textoEdad);
    resultadoReserva.appendChild(aviso);
    resultadoReserva.hidden = false;
    mensajeReserva.textContent = "";
});

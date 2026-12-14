// Guardamos los coches en el almacenamiento local del navegador.
var formulario = document.getElementById("formulario-coches");
var listaCoches = document.getElementById("lista-coches");
var mensaje = document.getElementById("mensaje-formulario");

// Recuperamos los coches guardados anteriormente.
var cochesGuardados = JSON.parse(localStorage.getItem("cochesArbez")) || [];

// Creamos la ventana donde se verá la información del coche.
var ventana = document.createElement("div");
ventana.className = "ventana-coche";
ventana.id = "ventana-coche";
ventana.setAttribute("aria-hidden", "true");

var contenidoVentana = document.createElement("div");
contenidoVentana.className = "ventana-coche__contenido";

var cerrar = document.createElement("button");
cerrar.className = "ventana-coche__cerrar";
cerrar.type = "button";
cerrar.textContent = "CERRAR X";

var imagenGrande = document.createElement("img");
imagenGrande.className = "ventana-coche__imagen";
imagenGrande.alt = "";

var nombreGrande = document.createElement("h2");
var descripcionGrande = document.createElement("p");

contenidoVentana.appendChild(cerrar);
contenidoVentana.appendChild(imagenGrande);
contenidoVentana.appendChild(nombreGrande);
contenidoVentana.appendChild(descripcionGrande);
ventana.appendChild(contenidoVentana);
document.body.appendChild(ventana);

// Esta función abre la ficha del coche seleccionado.
function verCoche(coche) {
    imagenGrande.src = coche.imagen;
    imagenGrande.alt = coche.nombre;
    nombreGrande.textContent = coche.nombre;
    descripcionGrande.textContent = coche.descripcion;
    ventana.classList.add("ventana-coche--abierta");
    ventana.setAttribute("aria-hidden", "false");
}

// Esta función cierra la ficha del coche.
function cerrarVentana() {
    ventana.classList.remove("ventana-coche--abierta");
    ventana.setAttribute("aria-hidden", "true");
}

cerrar.addEventListener("click", cerrarVentana);

ventana.addEventListener("click", function (evento) {
    if (evento.target === ventana) {
        cerrarVentana();
    }
});

document.addEventListener("keydown", function (evento) {
    if (evento.key === "Escape") {
        cerrarVentana();
    }
});

// Esta función crea una tarjeta para cada coche.
function mostrarCoche(coche) {
    var tarjeta = document.createElement("article");
    tarjeta.className = "coche coche--anadido";
    tarjeta.tabIndex = 0;
    tarjeta.setAttribute("role", "button");
    tarjeta.setAttribute("aria-label", "Ver " + coche.nombre);

    var foto = document.createElement("div");
    foto.className = "coche__foto";

    var imagen = document.createElement("img");
    imagen.src = coche.imagen;
    imagen.alt = coche.nombre;
    foto.appendChild(imagen);

    var informacion = document.createElement("div");
    informacion.className = "coche__info";

    var tipo = document.createElement("p");
    tipo.className = "coche__tipo";
    tipo.textContent = "AÑADIDO A ARBEZ";

    var nombre = document.createElement("h3");
    nombre.textContent = coche.nombre;

    var descripcion = document.createElement("p");
    descripcion.className = "coche__descripcion";
    descripcion.textContent = coche.descripcion;

    var enlace = document.createElement("span");
    enlace.className = "coche__ver";
    enlace.textContent = "VER VEHÍCULO ↗";

    informacion.appendChild(tipo);
    informacion.appendChild(nombre);
    informacion.appendChild(descripcion);
    informacion.appendChild(enlace);

    tarjeta.appendChild(foto);
    tarjeta.appendChild(informacion);

    tarjeta.addEventListener("click", function () {
        verCoche(coche);
    });

    tarjeta.addEventListener("keydown", function (evento) {
        if (evento.key === "Enter" || evento.key === " ") {
            evento.preventDefault();
            verCoche(coche);
        }
    });

    listaCoches.appendChild(tarjeta);
}

// Mostramos al abrir la página los coches que ya estaban guardados.
for (var i = 0; i < cochesGuardados.length; i++) {
    mostrarCoche(cochesGuardados[i]);
}

// Cuando se envía el formulario, añadimos el nuevo coche.
formulario.addEventListener("submit", function (evento) {
    evento.preventDefault();

    var nombre = document.getElementById("nombre-coche").value.trim();
    var imagen = document.getElementById("imagen-coche").value.trim();
    var descripcion = document.getElementById("descripcion-coche").value.trim();

    if (nombre === "" || imagen === "" || descripcion === "") {
        mensaje.textContent = "Completa todos los campos.";
        return;
    }

    var cocheNuevo = {
        nombre: nombre,
        imagen: imagen,
        descripcion: descripcion
    };

    cochesGuardados.push(cocheNuevo);

    // Guardamos la lista de coches en el navegador.
    localStorage.setItem("cochesArbez", JSON.stringify(cochesGuardados));

    mostrarCoche(cocheNuevo);
    formulario.reset();
    mensaje.textContent = "¡Coche añadido! Puedes pulsar su tarjeta para ver sus detalles.";
});


let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

let total = 0;

function calcularTotal() {
    total = 0;

    for (let i = 0; i < carrito.length; i++) {
        total = total + carrito[i].precio;
    }
}

function agregarAlCarrito(nombre, precio) {

    carrito.push({
        nombre: nombre,
        precio: precio
    });

    localStorage.setItem("carrito", JSON.stringify(carrito));

    alert(nombre + " se agregó al carrito");

    mostrarCarrito();
}

function mostrarCarrito() {

    calcularTotal();

    let lista = "";

    for (let i = 0; i < carrito.length; i++) {

        lista += "<p>" +
            carrito[i].nombre +
            " - $" +
            carrito[i].precio +
            "</p>";
    }

    let elementoCarrito = document.getElementById("carrito");
    let elementoTotal = document.getElementById("total");

    if (elementoCarrito) {
        elementoCarrito.innerHTML = lista;
    }

    if (elementoTotal) {
        elementoTotal.textContent = total;
    }
}

function generarTicket() {

    if (carrito.length === 0) {
        alert("El carrito está vacío");
        return;
    }

    calcularTotal();

    let fecha = new Date();

    let texto = "==============================<br>";
    texto += "       TICKET DE COMPRA<br>";
    texto += "==============================<br>";

    texto += "Fecha: " + fecha.toLocaleString() + "<br><br>";

    texto += "PRODUCTOS:<br>";

    for (let i = 0; i < carrito.length; i++) {

        texto += "- " + carrito[i].nombre +
            " .......... $" + carrito[i].precio + "<br>";
    }

    texto += "<br>==============================<br>";
    texto += "TOTAL A PAGAR: $" + total + "<br>";
    texto += "==============================<br>";
    texto += "¡Gracias por su compra!";

    document.getElementById("ticket").innerHTML = texto;

    // Mostrar botón de finalizar compra
    document.getElementById("finalizar").style.display = "block";
}

function finalizarCompra() {

    // Vaciar el carrito
    carrito = [];

    // Guardar el carrito vacío
    localStorage.setItem("carrito", JSON.stringify(carrito));

    // Mostrar mensaje
    alert("¡Compra finalizada correctamente!");

    // Actualizar la página
    location.reload();
}

mostrarCarrito();


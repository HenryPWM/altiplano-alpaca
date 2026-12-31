// G-06, paso 2: total del pedido.

// Calcula el total en soles. Rechaza datos que el formulario no admite.
function calcularTotalPedido(precioUnitario, cantidad) {
  if (!Number.isFinite(precioUnitario) || precioUnitario <= 0) {
    throw new Error("Selecciona una prenda para ver el total.");
  }
  if (!Number.isInteger(cantidad) || cantidad < 1 || cantidad > 20) {
    throw new Error("La cantidad debe ser un número entero entre 1 y 20.");
  }
  return precioUnitario * cantidad;
}

const selectorProducto = document.querySelector("#producto");
const campoCantidad = document.querySelector("#cantidad");
const textoTotal = document.querySelector("#total-pedido");

// Lee el formulario y escribe en la página el total o el motivo del rechazo.
function mostrarTotalPedido() {
  const prenda = productos.find((p) => p.id === selectorProducto.value && p.disponible);
  try {
    const total = calcularTotalPedido(prenda?.precio, Number(campoCantidad.value));
    textoTotal.textContent = `Total de las prendas: S/ ${total.toFixed(2)}`;
  } catch (error) {
    textoTotal.textContent = error.message;
  }
}

selectorProducto.addEventListener("change", mostrarTotalPedido);
campoCantidad.addEventListener("input", mostrarTotalPedido);
mostrarTotalPedido();

// La fecha mínima del pedido es el día de hoy, en la hora local (formato AAAA-MM-DD).
function obtenerFechaDeHoy() {
  const hoy = new Date();
  const mes = String(hoy.getMonth() + 1).padStart(2, "0");
  const dia = String(hoy.getDate()).padStart(2, "0");
  return `${hoy.getFullYear()}-${mes}-${dia}`;
}

document.querySelector("#fecha-entrega").setAttribute("min", obtenerFechaDeHoy());

// La dirección es obligatoria solo cuando se elige envío.
const campoDireccion = document.querySelector("#direccion");
const opcionEnvio = document.querySelector("#entrega-envio");

function actualizarDireccionObligatoria() {
  campoDireccion.required = opcionEnvio.checked;
}

for (const opcion of document.querySelectorAll('input[name="modalidad"]')) {
  opcion.addEventListener("change", actualizarDireccionObligatoria);
}
actualizarDireccionObligatoria();

// G-06, paso 4: el catálogo se genera a partir del arreglo "productos" (js/productos.js).

// Crea un elemento con su clase y su texto.
function crearElemento(etiqueta, clase, texto) {
  const elemento = document.createElement(etiqueta);
  elemento.className = clase;
  elemento.textContent = texto;
  return elemento;
}

// El botón de una prenda: enlace al formulario o botón desactivado si está agotada.
function crearAccion(producto) {
  if (!producto.disponible) {
    const boton = crearElemento("button", "btn", "Agotado");
    boton.type = "button";
    boton.disabled = true;
    return boton;
  }
  const enlace = crearElemento("a", "btn btn-primario", "Pedir prenda");
  enlace.setAttribute("href", "pedido.html");
  return enlace;
}

// La tarjeta completa de una prenda.
function crearTarjeta(producto) {
  const tarjeta = crearElemento("article", "producto", "");
  if (producto.destacado) {
    tarjeta.classList.add("destacado");
  }
  if (!producto.disponible) {
    tarjeta.classList.add("agotado");
  }

  const imagen = document.createElement("img");
  imagen.setAttribute("src", producto.imagen);
  imagen.setAttribute("alt", producto.alt);

  const parteSuperior = document.createElement("div");
  parteSuperior.append(
    imagen,
    crearElemento("h3", "", producto.nombre),
    crearElemento("p", "", producto.detalle),
  );

  const claseEstado = producto.disponible ? "estado estado-disponible" : "estado estado-agotado";
  const parteInferior = document.createElement("div");
  parteInferior.append(
    crearElemento("p", "precio", `S/ ${producto.precio.toFixed(2)}`),
    crearElemento("p", claseEstado, producto.disponible ? "Disponible" : "Agotado"),
    crearAccion(producto),
  );

  tarjeta.append(parteSuperior, parteInferior);
  return tarjeta;
}

const contenedorCatalogo = document.querySelector("#catalogo");
for (const producto of productos) {
  contenedorCatalogo.append(crearTarjeta(producto));
}

// Resumen calculado con filter.
const cantidadDisponibles = productos.filter((p) => p.disponible).length;
document.querySelector("#resumen").textContent =
  `${cantidadDisponibles} de ${productos.length} prendas disponibles.`;

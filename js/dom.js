// G-06, paso 3: seleccionar elementos del DOM y cambiar contenido, atributo y clase.

// Contenido
const tituloCatalogo = document.querySelector("#productos h2");
tituloCatalogo.textContent = "Catálogo de prendas artesanales";

// Atributo
const imagenPortada = document.querySelector("#inicio img");
imagenPortada.setAttribute("alt", "Chalinas, gorros y otros tejidos de lana de alpaca hechos en Puno");

// Clase
const lema = document.querySelector(".destacado-texto");
lema.classList.add("lema-resaltado");

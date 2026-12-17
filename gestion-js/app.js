const contenedor = document.getElementById("elementos");
const selectorColor = document.getElementById("color");

function actualizarContador() {
  document.getElementById("contador").textContent = contenedor.children.length;
}

function cambiarColor() {
  const color = selectorColor.value;
  document.body.style.backgroundColor = color;

  const imagenes = document.querySelectorAll(".imagen");
  for (let i = 0; i < imagenes.length; i++) {
    imagenes[i].style.backgroundColor = color;
  }
}

function anadirFruta(fruta) {
  const caja = document.createElement("article");
  caja.className = "elemento";
  caja.innerHTML = `
    <img class="imagen" src="${fruta.img}" alt="${fruta.nombre}">
    <h3 class="nombre">${fruta.nombre}</h3>
    <button class="cambiar">Cambiar</button>
    <button class="borrar">Borrar</button>
  `;

  // Cada caja tiene su propia imagen y sus dos botones.
  const imagen = caja.querySelector("img");
  imagen.style.backgroundColor = document.body.style.backgroundColor;

  caja.querySelector(".cambiar").addEventListener("click", function () {
    const nueva = otraFruta(imagen.alt);
    imagen.src = nueva.img;
    imagen.alt = nueva.nombre;
    caja.querySelector("h3").textContent = nueva.nombre;
  });

  caja.querySelector(".borrar").addEventListener("click", function () {
    caja.remove();
    actualizarContador();
  });

  contenedor.appendChild(caja);
  actualizarContador();
}

function resetear() {
  contenedor.innerHTML = "";
  selectorColor.value = COLOR_INICIAL;
  cambiarColor();

  for (let i = 0; i < NUM_INICIAL; i++) {
    anadirFruta(FRUTAS[i]);
  }
}

document.getElementById("btn-color").addEventListener("click", cambiarColor);
document.getElementById("btn-reset").addEventListener("click", resetear);
document.getElementById("btn-anadir").addEventListener("click", function () {
  anadirFruta(frutaAlAzar());
});

resetear();

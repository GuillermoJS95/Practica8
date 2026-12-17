// Lista de frutas que usan las dos versiones (jQuery y JavaScript)
const FRUTAS = [
  { nombre: "Manzana",  img: "../assets/img/manzana.png" },
  { nombre: "Plátano",  img: "../assets/img/platano.png" },
  { nombre: "Cereza",   img: "../assets/img/cereza.png" },
  { nombre: "Naranja",  img: "../assets/img/naranja.png" },
  { nombre: "Sandía",   img: "../assets/img/sandia.png" },
  { nombre: "Uvas",     img: "../assets/img/uvas.png" },
  { nombre: "Fresa",    img: "../assets/img/fresa.png" },
  { nombre: "Pera",     img: "../assets/img/pera.png" },
  { nombre: "Piña",     img: "../assets/img/pina.png" },
  { nombre: "Aguacate", img: "../assets/img/aguacate.png" }
];

// Cuántas frutas hay al cargar la página y al pulsar "Resetear"
const NUM_INICIAL = 6;
const COLOR_INICIAL = "#4caf50";

function frutaAlAzar() {
  const posicion = Math.floor(Math.random() * FRUTAS.length);
  return FRUTAS[posicion];
}

// Si sale la misma fruta, volvemos a sortear.
function otraFruta(nombreActual) {
  let fruta = frutaAlAzar();
  while (fruta.nombre === nombreActual) {
    fruta = frutaAlAzar();
  }
  return fruta;
}

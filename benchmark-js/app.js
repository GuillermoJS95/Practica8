const zona = document.getElementById("zona");
let estado = "inicial";
let temporizador;
let inicio;

// Cada estado tiene un color distinto en el CSS.
function mostrar(nuevoEstado, titulo, mensaje, aviso) {
  estado = nuevoEstado;
  zona.className = estado;
  document.getElementById("titulo").textContent = titulo;
  document.getElementById("mensaje").textContent = mensaje;
  document.getElementById("aviso").textContent = aviso;
}

function ponerRojo() {
  mostrar("rojo", "¡Pulsa!", "", "");
  inicio = Date.now();
}

zona.addEventListener("click", function () {
  if (estado === "espera") {
    // Si se adelanta, cancelamos el cambio a rojo.
    clearTimeout(temporizador);
    mostrar("pronto", "¡Demasiado pronto!", "Espera a que salga el rojo.", "Pulsa para repetir");
  } else if (estado === "rojo") {
    const tiempo = Date.now() - inicio;
    mostrar("resultado", tiempo + " ms", "Tu tiempo de reacción", "Pulsa para repetir");
  } else {
    // Al empezar o repetir, esperamos entre 2 y 5 segundos.
    mostrar("espera", "Espera al rojo…", "No pulses todavía.", "");
    const espera = 2000 + Math.random() * 3000;
    temporizador = setTimeout(ponerRojo, espera);
  }
});

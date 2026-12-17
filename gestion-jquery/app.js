function actualizarContador() {
  $("#contador").text($(".elemento").length);
}

function cambiarColor() {
  const color = $("#color").val();
  $("body, .imagen").css("background-color", color);
}

function anadirFruta(fruta) {
  const caja = $(`
    <article class="elemento">
      <img class="imagen" src="${fruta.img}" alt="${fruta.nombre}">
      <h3 class="nombre">${fruta.nombre}</h3>
      <button class="cambiar">Cambiar</button>
      <button class="borrar">Borrar</button>
    </article>
  `);

  // Cada caja tiene su propia imagen y sus dos botones.
  const imagen = caja.find("img");
  imagen.css("background-color", $("body").css("background-color"));

  caja.find(".cambiar").on("click", function () {
    const nueva = otraFruta(imagen.attr("alt"));
    imagen.attr("src", nueva.img);
    imagen.attr("alt", nueva.nombre);
    caja.find("h3").text(nueva.nombre);
  });

  caja.find(".borrar").on("click", function () {
    caja.remove();
    actualizarContador();
  });

  $("#elementos").append(caja);
  actualizarContador();
}

function resetear() {
  $("#elementos").empty();
  $("#color").val(COLOR_INICIAL);
  cambiarColor();

  for (let i = 0; i < NUM_INICIAL; i++) {
    anadirFruta(FRUTAS[i]);
  }
}

$("#btn-color").on("click", cambiarColor);
$("#btn-reset").on("click", resetear);
$("#btn-anadir").on("click", function () {
  anadirFruta(frutaAlAzar());
});

resetear();

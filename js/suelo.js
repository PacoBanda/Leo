// ============================================================
// suelo.js — Los juguetes que hay en el suelo.
// Pinta los juguetes de la ronda y avisa cuando tocas uno.
// Lo usan el juego de figuras y el de recoger la habitación,
// para que el suelo sea el mismo en los dos.
// ============================================================

import { nombreEnIngles } from "./juguetes.js";

// El hueco de la página donde van los juguetes.
const suelo = document.getElementById("juguetes");

// Los juguetes que hay ahora mismo en el suelo,
// cada uno con su botón en la pantalla.
let enElSuelo = [];

// Qué hace: pone unos juguetes en el suelo, cada uno como
//   un botón grande con su forma, su tamaño y su color.
// Recibe: la lista de juguetes y qué hacer cuando tocas uno
//   (recibe el juguete tocado y su botón).
// Devuelve: nada.
export function ponerJuguetes(juguetes, alTocar) {
  suelo.innerHTML = "";
  enElSuelo = [];
  for (const juguete of juguetes) {
    const boton = document.createElement("button");
    boton.type = "button";
    boton.className = [
      "juguete",
      juguete.tipo === "ball" ? "pelota" : "cubo",
      juguete.tamano === "small" ? "pequeno" : "grande",
      `color-${juguete.color}`,
    ].join(" ");
    boton.setAttribute("aria-label", nombreEnIngles(juguete));
    boton.addEventListener("click", () => alTocar(juguete, boton));
    suelo.appendChild(boton);
    enElSuelo.push({ juguete, boton });
  }
}

// Qué hace: mueve el suelo de juguetes a otro hueco de la
//   página: dentro del cajón abierto cuando juegas a las
//   formas, y abajo en la habitación cuando recoges.
// Recibe: el hueco donde va ahora. Devuelve: nada.
export function moverSuelo(destino) {
  destino.appendChild(suelo);
  suelo.hidden = false;
}

// Qué hace: quita un juguete del suelo, porque ya está
//   guardado en el baúl.
// Recibe: el juguete que se guarda. Devuelve: nada.
export function quitarJuguete(juguete) {
  const posicion = enElSuelo.findIndex((item) => item.juguete === juguete);
  if (posicion >= 0) {
    enElSuelo[posicion].boton.remove();
    enElSuelo.splice(posicion, 1);
  }
}

// Qué hace: busca el botón de un juguete en el suelo,
//   para poder animarlo cuando vuela al baúl.
// Recibe: el juguete. Devuelve: su botón, o null si no está.
export function botonDe(juguete) {
  const item = enElSuelo.find((entrada) => entrada.juguete === juguete);
  return item ? item.boton : null;
}

// Qué hace: dice qué juguetes quedan todavía en el suelo.
// Recibe: nada. Devuelve: la lista de juguetes que quedan.
export function juguetesEnElSuelo() {
  return enElSuelo.map((item) => item.juguete);
}

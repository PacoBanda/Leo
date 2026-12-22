// ============================================================
// pared.js — La pared explicada: qué hay en la pared y
// dónde está cada cosa. Posiciones con lo ya vivido:
// arriba, abajo, al lado, entre. Aquí crecerán la foto de
// familia, el póster del cuerpo y el sistema solar.
// ============================================================

import { decir } from "./frases.js";
import { ponerEstado } from "./estado.js";

// Lo que hay en la pared, con su posición.
const COSAS = [
  { id: "wall", nombre: "the wall",
    frase: "My wall is blue!",
    ayuda: "¡Mi pared es azul!" },
  { id: "numbers-poster", nombre: "the numbers poster",
    frase: "The numbers poster is on the wall.",
    ayuda: "El póster de números está en la pared." },
  { id: "clock", nombre: "the clock",
    frase: "The clock is between the posters.",
    ayuda: "El reloj está entre los pósters." },
  { id: "letters-poster", nombre: "the letters poster",
    frase: "The letters poster is next to the clock.",
    ayuda: "El póster de letras está al lado del reloj." },
  { id: "window", nombre: "the window",
    frase: "The window is above the bed.",
    ayuda: "La ventana está encima de la cama." },
];

// Qué hace: pone la pared en marcha. Al abrirla, Lea la
//   explica y tocas cada cosa para oír dónde está.
// Recibe: nada. Devuelve: nada.
export function iniciarPared() {
  const panel = document.getElementById("pared");
  const interior = document.getElementById("pared-interior");
  interior.innerHTML = "";
  // La lección se da por vivida al tocar las cuatro cosas,
  // no con la primera: posiciones se aprenden recorriéndolas.
  const tocadas = new Set();
  for (const cosa of COSAS) {
    const boton = document.createElement("button");
    boton.type = "button";
    boton.className = "cosa-pared";
    boton.textContent = cosa.nombre;
    boton.addEventListener("click", () => {
      decir(cosa.frase, cosa.ayuda);
      tocadas.add(cosa.id);
      boton.classList.add("tocada");
      if (tocadas.size === COSAS.length) {
        localStorage.setItem("ingles-leo-vivido-pared-leccion", "si");
        ponerEstado("pared", "hecha");
      }
    });
    interior.appendChild(boton);
  }
  document.getElementById("boton-cerrar-pared")
    .addEventListener("click", () => { panel.hidden = true; });
}

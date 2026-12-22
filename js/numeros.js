// ============================================================
// numeros.js — El póster de números de la pared.
// Está en la habitación desde el principio, como en la de un
// niño de verdad, pero solo se abre cuando Leo te lo enseña
// en el plan de estudio. Dentro, los números del 1 al 10 con
// su nombre, y el juego de contar pelotas de verdad.
// ============================================================

import { decir } from "./frases.js";
import { ponerEstado } from "./estado.js";
import { ensenarMueble } from "./habitacion.js";

const NUMEROS = [
  [1, "one", "uno"], [2, "two", "dos"], [3, "three", "tres"],
  [4, "four", "cuatro"], [5, "five", "cinco"], [6, "six", "seis"],
  [7, "seven", "siete"], [8, "eight", "ocho"], [9, "nine", "nueve"],
  [10, "ten", "diez"],
];

// Qué hace: Leo te enseña unas pelotas y te pregunta cuántas
//   hay. Tú respondes en Yo digo, diciéndolo en voz alta.
// Recibe: el hueco de las pelotas. Devuelve: nada.
function contarPelotas(hueco) {
  const cuantas = 1 + Math.floor(Math.random() * 5);
  const colores = ["#e74c3c", "#3498db", "#f1c40f", "#2ecc71", "#9b59b6"];
  hueco.innerHTML = Array.from({ length: cuantas }, (_, i) =>
    `<span class="pelota-contar" style="background:${colores[i]}"></span>`
  ).join("");
  decir("How many balls?", "¿Cuántas pelotas hay? Cuéntalas y dilo en voz alta.");
  const preguntas = document.getElementById("preguntas");
  preguntas.innerHTML = "";
  for (const [numero, enIngles] of NUMEROS.slice(0, 5)) {
    const boton = document.createElement("button");
    boton.type = "button";
    boton.textContent = `${enIngles} ball${numero > 1 ? "s" : ""}!`;
    boton.addEventListener("click", () => {
      if (numero === cuantas) {
        preguntas.hidden = true;
        localStorage.setItem("ingles-leo-vivido-numeros", "si");
      ponerEstado("numeros", "hecha");
        decir(`Yes! ${enIngles} ball${numero > 1 ? "s" : ""}! Well done!`,
          `¡Sí! ¡${numero} pelota${numero > 1 ? "s" : ""}! ¡Muy bien!`);
      } else {
        decir("Count again!", "¡Cuenta otra vez!");
      }
    });
    preguntas.appendChild(boton);
  }
  preguntas.hidden = false;
}

// Qué hace: pone el póster de números en marcha.
// Recibe: nada. Devuelve: nada.
export function iniciarNumeros() {
  const panel = document.getElementById("numeros");
  const interior = document.getElementById("numeros-interior");
  const pelotas = document.getElementById("pelotas-contar");

  for (const [numero, enIngles, enEspanol] of NUMEROS) {
    const tarjeta = document.createElement("button");
    tarjeta.type = "button";
    tarjeta.className = "numero-poster";
    tarjeta.innerHTML = `<strong>${numero}</strong><span>${enIngles}</span>`;
    tarjeta.addEventListener("click", () => {
      localStorage.setItem("ingles-leo-vivido-numeros", "si");
      ponerEstado("numeros", "hecha");
      decir(enIngles, enEspanol);
    });
    interior.appendChild(tarjeta);
  }

  document.getElementById("boton-contar").addEventListener("click", () =>
    contarPelotas(pelotas));

  document.getElementById("boton-numeros").addEventListener("click", () => {
    document.getElementById("escena-interior").appendChild(panel);
    document.getElementById("boton-numeros").hidden = true;
    panel.hidden = false;
    ensenarMueble("numbers-poster");
    decir("Look at my numbers poster! Let's count!",
      "¡Mira mi póster de números! ¡Vamos a contar!");
  });
  document.getElementById("boton-cerrar-numeros")
    .addEventListener("click", () => { panel.hidden = true; });
}

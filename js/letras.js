// ============================================================
// letras.js — El póster de letras de la pared.
// Después de los números, como fijó Paco: primero contar,
// después deletrear. El póster está en la pared desde el
// principio y solo se abre cuando Leo lo enseña en el plan.
// Dentro, el abecedario con una palabra por letra y el juego
// de deletrear nombres.
// ============================================================

import { decir } from "./frases.js";
import { ensenarMueble } from "./habitacion.js";
import { nombre } from "./personaje.js";

const LETRAS = [
  ["A", "apple", "manzana"], ["B", "ball", "pelota"],
  ["C", "cat", "gato"], ["D", "dog", "perro"],
  ["E", "egg", "huevo"], ["F", "fish", "pez"],
  ["G", "goat", "cabra"], ["H", "hat", "gorro"],
  ["I", "ice cream", "helado"], ["J", "jumper", "jersey"],
  ["K", "kite", "cometa"], ["L", "lion", "león"],
  ["M", "moon", "luna"], ["N", "nose", "nariz"],
  ["O", "orange", "naranja"], ["P", "pig", "cerdo"],
  ["Q", "queen", "reina"], ["R", "rain", "lluvia"],
  ["S", "sun", "sol"], ["T", "table", "mesa"],
  ["U", "umbrella", "paraguas"], ["V", "van", "furgoneta"],
  ["W", "window", "ventana"], ["X", "box", "caja"],
  ["Y", "yellow", "amarillo"], ["Z", "zebra", "cebra"],
];

// Qué hace: Leo deletrea su nombre y te pregunta cómo se
//   deletrea el tuyo. Tú respondes en Yo digo, en voz alta.
// Recibe: nada. Devuelve: nada.
function deletrearNombres() {
  const suNombre = nombre();
  const deletreo = suNombre.toUpperCase().split("").join("-");
  decir(`${deletreo}, ${suNombre}!`,
    `¡${deletreo}, ${suNombre}! Así se deletrea mi nombre.`,
    () => {
      decir("How do you spell your name?",
        "¿Cómo se deletrea tu nombre? Dilo en voz alta, letra a letra.");
      const tuNombre = localStorage.getItem("ingles-leo-nombre") || "";
      const preguntas = document.getElementById("preguntas");
      preguntas.innerHTML = "";
      if (tuNombre) {
        const boton = document.createElement("button");
        boton.type = "button";
        boton.textContent =
          `${tuNombre.toUpperCase().split("").join("-")}, ${tuNombre}!`;
        boton.addEventListener("click", () => {
          preguntas.hidden = true;
          localStorage.setItem("ingles-leo-vivido-letras", "si");
          decir("Great job!", "¡Muy bien!");
        });
        preguntas.appendChild(boton);
        preguntas.hidden = false;
      }
    });
}

// Qué hace: pone el póster de letras en marcha.
// Recibe: nada. Devuelve: nada.
export function iniciarLetras() {
  const panel = document.getElementById("letras");
  const interior = document.getElementById("letras-interior");

  for (const [letra, palabra, enEspanol] of LETRAS) {
    const tarjeta = document.createElement("button");
    tarjeta.type = "button";
    tarjeta.className = "letra-poster";
    tarjeta.innerHTML = `<strong>${letra}</strong><span>${palabra}</span>`;
    tarjeta.addEventListener("click", () => {
      localStorage.setItem("ingles-leo-vivido-letras", "si");
      decir(`${letra} is for ${palabra}.`,
        `${letra} de ${enEspanol}.`);
    });
    interior.appendChild(tarjeta);
  }

  document.getElementById("boton-deletrear").addEventListener("click",
    deletrearNombres);

  document.getElementById("boton-letras").addEventListener("click", () => {
    document.getElementById("escena-interior").appendChild(panel);
    document.getElementById("boton-letras").hidden = true;
    panel.hidden = false;
    ensenarMueble("letters-poster");
    decir("Look at my letters poster!",
      "¡Mira mi póster de letras! Toca una letra.");
  });
  document.getElementById("boton-cerrar-letras")
    .addEventListener("click", () => { panel.hidden = true; });
}

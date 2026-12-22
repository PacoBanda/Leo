// ============================================================
// letras.js — El póster de letras de la pared.
// Después de los números, como fijó Paco: primero contar,
// después deletrear. El póster está en la pared desde el
// principio y solo se abre cuando Leo lo enseña en el plan.
// Dentro, el abecedario con una palabra por letra y el juego
// de deletrear nombres.
// ============================================================

import { decir, mostrar } from "./frases.js";
import { hablar } from "./voz.js";
import { ensenarMueble } from "./habitacion.js";
import { nombre } from "./personaje.js";
import { palabrasDelDiccionario } from "./diccionario.js";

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
      ponerEstado("letras", "hecha");
          // Deletrear tu nombre es una presentación: se hace
          // una vez y el botón ya no sale más.
          localStorage.setItem("ingles-leo-nombre-deletreado", "si");
          document.getElementById("boton-deletrear").hidden = true;
          decir("Great job!", "¡Muy bien!");
        });
        preguntas.appendChild(boton);
        preguntas.hidden = false;
      }
    });
}

// Las palabras que ya sabes, para deletrearlas tocando las
// letras del póster una a una.
// Solo palabras que ya están en tu diccionario.
function palabrasParaDeletrear() {
  const palabras = palabrasDelDiccionario();
  return palabras.length ? palabras : ["ball", "cube"];
}
let deletreando = null;
let ultimaPalabra = "";

// Qué hace: Leo dice una palabra que ya sabes, tapada con
//   asteriscos en el texto para que no la leas, y tú tocas
//   las letras del póster una a una en orden.
// Recibe: nada. Devuelve: nada.
function deletrearPalabra() {
  const palabras = palabrasParaDeletrear();
  let palabra = palabras[Math.floor(Math.random() * palabras.length)];
  while (palabra === ultimaPalabra && palabras.length > 1) {
    palabra = palabras[Math.floor(Math.random() * palabras.length)];
  }
  ultimaPalabra = palabra;
  deletreando = { palabra, acertadas: 0, fallos: 0 };
  document.getElementById("boton-pista").hidden = false;
  pintarTapada();
  // Sin pistas: en el bocadillo la palabra va tapada con
  // asteriscos; solo se oye en la voz de Leo.
  mostrar(`Spell ${"*".repeat(palabra.length)}!`,
    "¡Deletrea la palabra tocando las letras una a una!");
  hablar(`Spell ${palabra}!`);
}

// Qué hace: pinta la palabra tapada, destapando las letras
//   ya acertadas en su sitio.
// Recibe: nada. Devuelve: nada.
function pintarTapada() {
  const hueco = document.getElementById("palabra-tapada");
  hueco.hidden = false;
  hueco.textContent = deletreando.palabra.split("").map((letra, i) =>
    i < deletreando.acertadas ? letra.toUpperCase() : "*").join(" ");
}

// Qué hace: Leo da una pista de la siguiente letra y se
//   ilumina en el póster. La pides tú en Yo digo con
//   Give me a clue!, o llega sola a los 3 fallos.
// Recibe: nada. Devuelve: nada.
function darPista() {
  if (!deletreando) return;
  const esperada = deletreando.palabra[deletreando.acertadas].toUpperCase();
  deletreando.fallos = 0;
  document.querySelectorAll(".letra-poster").forEach((tarjeta) => {
    if (tarjeta.querySelector("strong").textContent === esperada) {
      tarjeta.classList.add("letra-pista");
      tarjeta.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  });
  decir(`Ha ha! A clue! The next letter is ${esperada}.`,
    `¡Ja, ja! ¡Una pista! La siguiente letra es la ${esperada}.`);
}

// Qué hace: responde al tocar una letra deletreando. Si es la
//   que toca, se destapa; si no, Leo dice qué letra es y
//   sigues, sin castigo.
// Recibe: la letra tocada. Devuelve: si estaba deletreando.
function tocarDeletreando(letra) {
  if (!deletreando) return false;
  const esperada = deletreando.palabra[deletreando.acertadas].toUpperCase();
  if (letra === esperada) {
    deletreando.acertadas++;
    deletreando.fallos = 0;
    document.querySelectorAll(".letra-pista")
      .forEach((t) => t.classList.remove("letra-pista"));
    pintarTapada();
    if (deletreando.acertadas === deletreando.palabra.length) {
      const palabra = deletreando.palabra;
      deletreando = null;
      document.getElementById("boton-pista").hidden = true;
      decir(`${palabra}! Great job!`,
        `¡${palabra}! ¡Muy bien!`);
    }
  } else {
    deletreando.fallos++;
    const palabra = deletreando.palabra;
    // A los 3 fallos en la misma letra, Leo da una pista y la
    // letra se ilumina en el póster: los niños se corrigen
    // riéndose, sin quedarse bloqueados.
    if (deletreando.fallos >= 3) {
      darPista();
      return true;
    }
    decir("Ha ha! No! Try again!",
      `¡Ja, ja! ¡No! Esa es la ${letra}. Prueba otra vez la palabra.`,
      () => {
        mostrar(`Spell ${"*".repeat(palabra.length)}!`,
          "¡Deletrea la palabra tocando las letras una a una!");
        hablar(`Spell ${palabra}!`);
      });
  }
  return true;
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
      if (tocarDeletreando(letra)) return;
      localStorage.setItem("ingles-leo-vivido-letras", "si");
      ponerEstado("letras", "hecha");
      decir(`${letra} is for ${palabra}.`,
        `${letra} de ${enEspanol}.`);
    });
    interior.appendChild(tarjeta);
  }

  const botonNombre = document.getElementById("boton-deletrear");
  if (localStorage.getItem("ingles-leo-nombre-deletreado") === "si") {
    botonNombre.hidden = true;
  }
  botonNombre.addEventListener("click", deletrearNombres);
  document.getElementById("boton-deletrear-palabra")
    .addEventListener("click", deletrearPalabra);
  document.getElementById("boton-pista")
    .addEventListener("click", darPista);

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

// ============================================================
// reloj.js — El reloj de la pared, con su propio Open.
// Dentro, las horas en punto: tocas una y Leo la dice.
// Y un juego: Leo pone una hora y pregunta What time is it?
// ============================================================

import { decir } from "./frases.js";
import { ponerEstado } from "./estado.js";
import { ensenarMueble } from "./habitacion.js";

const HORAS = ["one", "two", "three", "four", "five", "six",
  "seven", "eight", "nine", "ten", "eleven", "twelve"];

// Qué hace: dibuja el reloj grande con la aguja en una hora.
// Recibe: la hora, de 1 a 12. Devuelve: el dibujo en SVG.
function dibujoReloj(hora) {
  const angulo = (hora % 12) * 30;
  const numeros = HORAS.map((nombre, indice) => {
    const a = ((indice + 1) % 12) * 30 * Math.PI / 180;
    const x = 100 + 74 * Math.sin(a);
    const y = 104 - 74 * Math.cos(a);
    return `<text x="${x}" y="${y}" text-anchor="middle"
      font-size="20" font-weight="bold" fill="#2c3e50">${indice + 1}</text>`;
  }).join("");
  return `<svg viewBox="0 0 200 200" aria-hidden="true">
    <circle cx="100" cy="100" r="94" fill="#ffffff"
      stroke="#e74c3c" stroke-width="10"/>
    ${numeros}
    <line x1="100" y1="100" x2="100" y2="52" stroke="#2c3e50"
      stroke-width="7" stroke-linecap="round"
      transform="rotate(${angulo} 100 100)"/>
    <line x1="100" y1="100" x2="100" y2="30" stroke="#2c3e50"
      stroke-width="4" stroke-linecap="round"/>
    <circle cx="100" cy="100" r="7" fill="#e74c3c"/>
  </svg>`;
}

// Qué hace: pone el reloj en marcha, con su panel y su juego.
// Recibe: nada. Devuelve: nada.
export function iniciarReloj() {
  const panel = document.getElementById("reloj");
  const interior = document.getElementById("reloj-interior");
  const preguntas = document.getElementById("preguntas");
  let horaDelJuego = null;

  function mostrarHora(hora) {
    interior.querySelector(".reloj-grande").innerHTML = dibujoReloj(hora);
  }

  // Las horas en punto, tocables.
  const fila = document.createElement("div");
  fila.className = "fila-horas";
  HORAS.forEach((nombre, indice) => {
    const hora = indice + 1;
    const boton = document.createElement("button");
    boton.type = "button";
    boton.className = "hora";
    boton.textContent = hora;
    boton.addEventListener("click", () => {
      localStorage.setItem("ingles-leo-vivido-pared", "si");
      ponerEstado("reloj", "hecha");
      mostrarHora(hora);
      decir(`It's ${nombre} o'clock!`,
        `¡Son las ${hora} en punto!`);
    });
    fila.appendChild(boton);
  });
  interior.appendChild(fila);

  // El juego: Leo pone una hora y tú la dices.
  const jugar = document.createElement("button");
  jugar.type = "button";
  jugar.className = "boton-juego-reloj";
  jugar.textContent = "What time is it?";
  jugar.addEventListener("click", () => {
    horaDelJuego = 1 + Math.floor(Math.random() * 12);
    mostrarHora(horaDelJuego);
    decir("What time is it?", "¿Qué hora es?", () => {
      preguntas.innerHTML = "";
      const opciones = [horaDelJuego,
        1 + (horaDelJuego % 12), 1 + ((horaDelJuego + 5) % 12)]
        .sort(() => Math.random() - 0.5);
      for (const hora of opciones) {
        const boton = document.createElement("button");
        boton.type = "button";
        boton.textContent = `It's ${HORAS[hora - 1]} o'clock!`;
        boton.addEventListener("click", () => {
          if (hora === horaDelJuego) {
            preguntas.hidden = true;
            localStorage.setItem("ingles-leo-vivido-pared", "si");
      ponerEstado("reloj", "hecha");
            decir("Great job!", "¡Muy bien!");
          } else {
            decir("Count again!", "¡Cuenta otra vez!");
          }
        });
        preguntas.appendChild(boton);
      }
      preguntas.hidden = false;
    });
  });
  interior.appendChild(jugar);

  document.getElementById("boton-reloj").addEventListener("click", () => {
    document.getElementById("escena-interior").appendChild(panel);
    panel.hidden = false;
    ensenarMueble("clock");
    mostrarHora(4);
    decir("This is my clock! Touch a number!",
      "¡Este es mi reloj! ¡Toca un número!");
  });
  document.getElementById("boton-cerrar-reloj")
    .addEventListener("click", () => {
      panel.hidden = true;
      preguntas.hidden = true;
    });
}

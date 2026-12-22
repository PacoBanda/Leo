// ============================================================
// dormir.js — La hora de dormir.
// La cama se abre como el cajón: almohada, manta, osito y
// lámpara. La lámpara se enciende y se apaga, y al apagarla
// Leo da las buenas noches.
// ============================================================

import { decir } from "./frases.js";
import { ponerEstado } from "./estado.js";
import { ensenarMueble } from "./habitacion.js";

// Qué hace: dibuja la cama entera en gris y solo la pieza
//   que se aprende en color, para que el ojo vaya a ella.
// Recibe: qué pieza va en color. Devuelve: su dibujo en SVG.
function camaCon(pieza) {
  const gris = "#c9ced6";
  const almohada = pieza === "pillow" ? "#f4c542" : gris;
  const manta = pieza === "blanket" ? "#2ecc71" : gris;
  return `<svg viewBox="0 0 120 100">
    <rect x="8" y="18" width="14" height="62" rx="7" fill="#a8aeb8"/>
    <rect x="104" y="38" width="10" height="42" rx="5" fill="#a8aeb8"/>
    <rect x="18" y="52" width="92" height="24" fill="#aebfe0"/>
    <path d="M44 52 h66 v24 H44 z" fill="${manta}"/>
    <rect x="20" y="40" width="30" height="18" rx="7" fill="${almohada}" stroke="#a8aeb8" stroke-width="2"/>
    <rect x="18" y="76" width="92" height="8" fill="#8f96a3"/>
  </svg>`;
}

const COSAS = [
  { id: "pillow", frase: "This is my pillow. It's soft!",
    ayuda: "Esta es mi almohada. ¡Es suave!",
    dibujo: camaCon("pillow") },
  { id: "blanket", frase: "This is my blanket. It keeps me warm!",
    ayuda: "Esta es mi manta. ¡Me mantiene caliente!",
    dibujo: camaCon("blanket") },
  { id: "teddy bear", frase: "This is my teddy bear. I love it!",
    ayuda: "Este es mi osito. ¡Me encanta!",
    dibujo: `<svg viewBox="0 0 100 100"><circle cx="28" cy="24" r="13" fill="#b5793f"/><circle cx="72" cy="24" r="13" fill="#b5793f"/><circle cx="28" cy="24" r="6" fill="#e8c39e"/><circle cx="72" cy="24" r="6" fill="#e8c39e"/><circle cx="50" cy="40" r="24" fill="#c98a4b"/><ellipse cx="50" cy="76" rx="24" ry="20" fill="#c98a4b"/><ellipse cx="50" cy="78" rx="13" ry="11" fill="#e8c39e"/><ellipse cx="50" cy="48" rx="10" ry="7" fill="#e8c39e"/><circle cx="41" cy="36" r="3.5" fill="#33302a"/><circle cx="59" cy="36" r="3.5" fill="#33302a"/><ellipse cx="50" cy="45" rx="4" ry="3" fill="#33302a"/><circle cx="24" cy="70" r="10" fill="#b5793f"/><circle cx="76" cy="70" r="10" fill="#b5793f"/></svg>` },
];

let luzEncendida = false;

// Qué hace: pone la cama en marcha.
// Recibe: nada. Devuelve: nada.
export function iniciarDormir() {
  const panel = document.getElementById("dormir");
  const interior = document.getElementById("dormir-interior");

  for (const cosa of COSAS) {
    const tarjeta = document.createElement("button");
    tarjeta.type = "button";
    tarjeta.className = "cosa-dormir";
    tarjeta.innerHTML =
      `<span class="cosa-dibujo">${cosa.dibujo}</span><strong>${cosa.id}</strong>`;
    tarjeta.addEventListener("click", () => {
      localStorage.setItem("ingles-leo-vivido-dormir", "si");
      ponerEstado("dormir", "hecha");
      decir(cosa.frase, cosa.ayuda);
    });
    interior.appendChild(tarjeta);
  }

  const lampara = document.createElement("button");
  lampara.type = "button";
  lampara.className = "cosa-dormir";
  lampara.innerHTML =
    `<span class="cosa-dibujo"><svg viewBox="0 0 100 100"><path d="M32 14 h36 l12 34 H20 z" fill="#f4c542"/><rect x="46" y="48" width="8" height="30" fill="#7f8c8d"/><rect x="30" y="78" width="40" height="8" rx="4" fill="#7f8c8d"/><circle cx="50" cy="42" r="9" fill="#fef9e7"/></svg></span><strong>lamp</strong>`;
  lampara.addEventListener("click", () => {
    localStorage.setItem("ingles-leo-vivido-dormir", "si");
      ponerEstado("dormir", "hecha");
    luzEncendida = !luzEncendida;
    lampara.classList.toggle("luz-encendida", luzEncendida);
    if (luzEncendida) {
      decir("Turn on the light! This is my lamp.",
        "¡Enciende la luz! Esta es mi lámpara.");
    } else {
      decir("Turn off the light. Good night!",
        "Apaga la luz. ¡Buenas noches!");
    }
  });
  interior.appendChild(lampara);

  document.getElementById("boton-sol").addEventListener("click", () => {
    // Buenos días directo desde la cama, para repetir la mañana.
    document.body.classList.remove("noche");
    document.getElementById("ropa-puesta").innerHTML = "";
    decir("Good morning! Did you sleep well?",
      "¡Buenos días! ¿Has dormido bien?", () => {
        const preguntas = document.getElementById("preguntas");
        preguntas.innerHTML = "";
        for (const frase of ["Yes, I slept very well!",
                             "No, I didn't sleep well."]) {
          const boton = document.createElement("button");
          boton.type = "button";
          boton.textContent = frase;
          boton.addEventListener("click", () => {
            preguntas.hidden = true;
            decir("I had a lovely dream!",
              "¡He tenido un bonito sueño!", () => {
                preguntas.innerHTML = "";
                const cuentame = document.createElement("button");
                cuentame.type = "button";
                cuentame.textContent = "Really? Tell me!";
                cuentame.addEventListener("click", () => {
                  preguntas.hidden = true;
                  decir("I was flying with the stars!",
                    "¡Estaba volando con las estrellas!", () => {
                      decir("I'm so happy to see you!",
                        "¡Me alegro mucho de verte!");
                    });
                });
                preguntas.appendChild(cuentame);
                preguntas.hidden = false;
              });
          });
          preguntas.appendChild(boton);
        }
        preguntas.hidden = false;
      });
  });

  document.getElementById("boton-luna").addEventListener("click", () => {
    document.getElementById("boton-cama").click();
  });

  document.getElementById("boton-cama").addEventListener("click", () => {
    // Buenas noches directo desde la cama: la noche empieza
    // de nuevo, pijama y despedida incluidos.
    localStorage.removeItem("ingles-leo-pijama-puesto");
    localStorage.removeItem("ingles-leo-despedida-dormir");
    localStorage.removeItem("ingles-leo-durmio-bien");
    document.getElementById("escena-interior").appendChild(panel);
    panel.hidden = false;
    ensenarMueble("bed");
    document.body.classList.add("noche");
    decir("This is my bed! Touch my pillow!",
      "¡Esta es mi cama! ¡Toca mi almohada!");
  });
  document.getElementById("boton-cerrar-dormir")
    .addEventListener("click", () => { panel.hidden = true; });
}

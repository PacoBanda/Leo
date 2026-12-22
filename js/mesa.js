// ============================================================
// mesa.js — La mesa de Leo, con su propio Open.
// Dentro, sus cosas de dibujar y del cole: libreta, lápiz,
// colores y la mochila. Tocas una y Leo la nombra con su
// para qué, como la ropa del armario.
// ============================================================

import { decir } from "./frases.js";
import { ponerEstado } from "./estado.js";
import { ensenarMueble } from "./habitacion.js";

const COSAS = [
  { id: "notebook", frase: "This is my notebook. I draw in it!",
    ayuda: "Esta es mi libreta. ¡Dibujo en ella!",
    dibujo: `<svg viewBox="0 0 100 100"><rect x="24" y="12" width="52" height="76" rx="6" fill="#ffffff" stroke="#3498db" stroke-width="5"/><line x1="38" y1="12" x2="38" y2="88" stroke="#3498db" stroke-width="4"/><circle cx="58" cy="42" r="11" fill="#f4c542"/><path d="M46 74 l12-16 8 10 6-7 8 13 z" fill="#2ecc71"/></svg>` },
  { id: "pencil", frase: "This is my pencil. I write with it!",
    ayuda: "Este es mi lápiz. ¡Escribo con él!",
    dibujo: `<svg viewBox="0 0 100 100"><g transform="rotate(35 50 50)"><rect x="42" y="14" width="16" height="52" fill="#f4c542"/><path d="M42 66 h16 l-8 20 z" fill="#e8c39e"/><path d="M47 78 h6 l-3 8 z" fill="#33302a"/><rect x="42" y="8" width="16" height="10" rx="3" fill="#e77fb0"/></g></svg>` },
  { id: "crayons", frase: "These are my crayons. I colour with them!",
    ayuda: "Estos son mis colores. ¡Coloreo con ellos!",
    dibujo: `<svg viewBox="0 0 100 100"><g><rect x="18" y="30" width="13" height="52" fill="#e74c3c"/><path d="M18 30 h13 l-6.5-16 z" fill="#e74c3c"/><rect x="38" y="30" width="13" height="52" fill="#3498db"/><path d="M38 30 h13 l-6.5-16 z" fill="#3498db"/><rect x="58" y="30" width="13" height="52" fill="#2ecc71"/><path d="M58 30 h13 l-6.5-16 z" fill="#2ecc71"/><rect x="78" y="30" width="13" height="52" fill="#f4c542"/><path d="M78 30 h13 l-6.5-16 z" fill="#f4c542"/></g></svg>` },
  { id: "school bag", frase: "This is my school bag. I take it to school!",
    ayuda: "Esta es mi mochila del cole. ¡La llevo al colegio!",
    dibujo: `<svg viewBox="0 0 100 100"><path d="M36 22 a14 12 0 0 1 28 0" fill="none" stroke="#7d3c98" stroke-width="7"/><rect x="20" y="22" width="60" height="66" rx="16" fill="#9b59b6"/><rect x="34" y="52" width="32" height="28" rx="9" fill="#7d3c98"/><circle cx="50" cy="40" r="7" fill="#f4c542"/></svg>` },
];

// Qué hace: pone la mesa en marcha, con su panel y sus cosas.
// Recibe: nada. Devuelve: nada.
export function iniciarMesa() {
  const panel = document.getElementById("mesa");
  const interior = document.getElementById("mesa-interior");

  for (const cosa of COSAS) {
    const tarjeta = document.createElement("button");
    tarjeta.type = "button";
    tarjeta.className = "cosa-dormir";
    tarjeta.innerHTML =
      `<span class="cosa-dibujo">${cosa.dibujo}</span><strong>${cosa.id}</strong>`;
    tarjeta.addEventListener("click", () => {
      localStorage.setItem("ingles-leo-vivido-mesa", "si");
      ponerEstado("mesa", "hecha");
      decir(cosa.frase, cosa.ayuda);
    });
    interior.appendChild(tarjeta);
  }

  document.getElementById("boton-mesa").addEventListener("click", () => {
    document.getElementById("escena-interior").appendChild(panel);
    panel.hidden = false;
    ensenarMueble("table");
    decir("Look at my table! Touch my notebook!",
      "¡Mira mi mesa! ¡Toca mi libreta!");
  });
  document.getElementById("boton-cerrar-mesa")
    .addEventListener("click", () => { panel.hidden = true; });
}

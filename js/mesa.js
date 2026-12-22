// ============================================================
// mesa.js — La mesa de Leo, con su propio Open.
// Dentro, sus cosas de dibujar y del cole: libreta, lápiz,
// colores y la mochila. Tocas una y Leo la nombra con su
// para qué, como la ropa del armario.
// ============================================================

import { decir } from "./frases.js";
import { ponerEstado, estadoDe } from "./estado.js";
import { ensenarMueble } from "./habitacion.js";

const COSAS = [
  { id: "homework notebook", frase: "This is my notebook. I draw in it!",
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

// El primer tema de deberes: el verbo to be, con su mini
// explicación y el ejercicio hecho juntos.
const EJERCICIO = [
  { pregunta: "I ___ happy.", opciones: ["am", "is", "are"], bien: "am",
    frase: "I am happy!", ayuda: "¡Estoy contenta!" },
  { pregunta: "She ___ my mum.", opciones: ["am", "is", "are"], bien: "is",
    frase: "She is my mum.", ayuda: "Ella es mi madre." },
  { pregunta: "He ___ big and strong.", opciones: ["am", "is", "are"], bien: "is",
    frase: "He is big and strong!", ayuda: "¡Él es grande y fuerte!" },
  { pregunta: "We ___ a family!", opciones: ["am", "is", "are"], bien: "are",
    frase: "We are a family!", ayuda: "¡Somos una familia!" },
  { pregunta: "They ___ my family.", opciones: ["am", "is", "are"], bien: "are",
    frase: "They are my family.", ayuda: "Ellos son mi familia." },
];

// Qué hace: abre la libreta de deberes con el verbo to be.
// Recibe: el interior de la mesa. Devuelve: nada.
function abrirDeberes(interior) {
  const panel = document.getElementById("mesa");
  let lista = panel.querySelector(".deberes");
  if (!lista) {
    lista = document.createElement("div");
    lista.className = "deberes";
    panel.appendChild(lista);
  }
  // Primero el índice de categorías de los deberes.
  lista.innerHTML = "<h3>My homework</h3>";
  const indice = document.createElement("button");
  indice.type = "button";
  indice.className = "juego-cajon";
  indice.textContent = "The verb to be";
  indice.addEventListener("click", () => abrirTema(lista));
  lista.appendChild(indice);
}

// Qué hace: abre la libreta por el tema, con dos hojas.
// Recibe: la libreta abierta. Devuelve: nada.
function abrirTema(lista) {
  lista.innerHTML = `<div class="libreta-abierta">
    <div class="hoja"><h3>The verb to be</h3>
    <p><strong>I am</strong> · yo soy / estoy<br>
    <strong>he / she is</strong> · él / ella es / está<br>
    <strong>we / they are</strong> · nosotros / ellos somos / están</p></div>
    <div class="hoja"><h3>Help me!</h3>
    <p>Choose the right word.</p><div class="hueco-ejercicio"></div></div>
    </div>`;
  let paso = 0;
  const hueco = lista.querySelector(".hueco-ejercicio");
  const pintar = () => {
    hueco.innerHTML = "";
    if (paso >= EJERCICIO.length) {
      decir("Thank you! My homework is done!",
        "¡Gracias! ¡Mis deberes están hechos!");
      return;
    }
    const ejercicio = EJERCICIO[paso];
    const texto = document.createElement("p");
    texto.className = "ejercicio-deberes";
    texto.textContent = ejercicio.pregunta;
    hueco.appendChild(texto);
    for (const opcion of ejercicio.opciones) {
      const boton = document.createElement("button");
      boton.type = "button";
      boton.className = "juego-cajon";
      boton.textContent = opcion;
      boton.addEventListener("click", () => {
        if (opcion === ejercicio.bien) {
          decir(ejercicio.frase, ejercicio.ayuda);
          paso += 1;
          setTimeout(pintar, 1600);
        } else {
          decir("Ha ha! No! Try again!", "¡Ja, ja! ¡No! ¡Prueba otra vez!");
        }
      });
      hueco.appendChild(boton);
    }
  };
  pintar();
}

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
      if (cosa.id === "homework notebook") {
        decir("I have homework! Can you help me?",
          "¡Tengo deberes! ¿Me ayudas?");
        abrirDeberes(interior);
        return;
      }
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

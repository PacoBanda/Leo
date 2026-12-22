// ============================================================
// familia.js — La foto de familia en la pared: los
// pronombres con personas de verdad. Tocas a cada uno y
// Lea dice quién es y su pronombre: he, she, we, they.
// ============================================================

import { decir } from "./frases.js";
import { ponerEstado } from "./estado.js";

// La familia de la foto, con su pronombre.
const FAMILIA = [
  { id: "mum", nombre: "Mum",
    frase: "This is my mum. She is happy!",
    ayuda: "Esta es mi mamá. ¡Ella está contenta!" },
  { id: "dad", nombre: "Dad",
    frase: "This is my dad. He is tall!",
    ayuda: "Este es mi papá. ¡Él es alto!" },
  { id: "sister", nombre: "Sister",
    frase: "This is my sister. She is small!",
    ayuda: "Esta es mi hermana. ¡Ella es pequeña!" },
  { id: "brother", nombre: "Brother",
    frase: "This is my brother. He is funny!",
    ayuda: "Este es mi hermano. ¡Él es gracioso!" },
  { id: "baby", nombre: "Baby",
    frase: "This is the baby. The baby is happy!",
    ayuda: "Este es el bebé. ¡El bebé está contento!" },
  { id: "family", nombre: "Family",
    frase: "We are a family! They are my family!",
    ayuda: "¡Somos una familia! ¡Ellos son mi familia!" },
];

// Qué hace: pone la foto de familia en marcha.
// Recibe: nada. Devuelve: nada.
export function iniciarFamilia() {
  const panel = document.getElementById("familia");
  const interior = document.getElementById("familia-interior");
  const tocados = new Set();
  interior.innerHTML = "";
  for (const persona of FAMILIA) {
    const boton = document.createElement("button");
    boton.type = "button";
    boton.className = "persona-familia";
    boton.textContent = persona.nombre;
    boton.addEventListener("click", () => {
      decir(persona.frase, persona.ayuda);
      boton.style.background = "#d5f5e3";
      tocados.add(persona.id);
      if (tocados.size === FAMILIA.length) {
        ponerEstado("familia", "hecha");
      }
    });
    interior.appendChild(boton);
  }
  document.getElementById("boton-abrir-familia")
    .addEventListener("click", () => {
      document.getElementById("escena-interior").appendChild(panel);
      panel.hidden = false;
      decir("This is my family photo. It's on the wall!",
        "Esta es mi foto de familia. ¡Está en la pared!");
    });
  document.getElementById("boton-cerrar-familia")
    .addEventListener("click", () => { panel.hidden = true; });
}

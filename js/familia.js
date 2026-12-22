// ============================================================
// familia.js — La foto de familia en la pared, como los
// demás cuando se abren: una sola foto grande con cada
// personaje tocable y su letrero debajo, y debajo las
// categorías Familia y Pronombres para profundizar.
// ============================================================

import { decir } from "./frases.js";
import { ponerEstado } from "./estado.js";

// Los de la foto, en orden: mamá, yo, bebé y papá.
const FOTO = [
  { id: "mum", nombre: "Mum", pronombre: "she", color: "#e84393",
    frase: "This is my mum. She is very beautiful!",
    ayuda: "Esta es mi madre. ¡Ella es muy guapa!" },
  { id: "me", nombre: "Me", pronombre: "she", color: "#f39c12",
    frase: "This is me! I am happy!",
    ayuda: "¡Esta soy yo! ¡Estoy contenta!" },
  { id: "baby", nombre: "Baby", pronombre: "he", color: "#f7c59f",
    frase: "This is the baby. He doesn't stop crying!",
    ayuda: "Este es el bebé. ¡No para de llorar!" },
  { id: "dad", nombre: "Dad", pronombre: "he", color: "#3498db",
    frase: "This is my dad. He is big and strong!",
    ayuda: "Este es mi padre. ¡Él es grande y fuerte!" },
];

// Qué hace: dibuja a cada persona de la foto.
// Recibe: su color y su altura. Devuelve: el dibujo en SVG.
function dibujoPersona(color, alto) {
  return `<svg viewBox="0 0 100 150" aria-hidden="true">
    <circle cx="50" cy="${150 - alto}" r="18" fill="#f7c59f"/>
    <path d="M28 148 v-${alto - 34} q0-22 22-22 t22 22 v${alto - 34} z"
      fill="${color}"/></svg>`;
}

// Qué hace: pone la foto de familia en marcha.
// Recibe: nada. Devuelve: nada.
export function iniciarFamilia() {
  const panel = document.getElementById("familia");
  const interior = document.getElementById("familia-interior");
  const tocados = new Set();
  let buscando = null;
  interior.innerHTML = "";

  // La foto: los cuatro juntos, cada uno tocable.
  const foto = document.createElement("div");
  foto.className = "foto-familia";
  for (const persona of FOTO) {
    const boton = document.createElement("button");
    boton.type = "button";
    boton.className = "persona-foto";
    const alto = persona.id === "baby" ? 70
      : persona.id === "me" ? 95 : 125;
    boton.innerHTML = dibujoPersona(persona.color, alto) +
      `<span>${persona.nombre}</span>`;
    boton.addEventListener("click", () => {
      if (buscando) {
        if (persona.pronombre === buscando) {
          decir(`Yes! ${persona.frase}`, persona.ayuda);
          buscando = null;
        } else {
          decir(`No, ${persona.frase} Who is ${buscando}?`,
            `No. ¿Quién es ${buscando === "she" ? "ella" : "él"}?`);
        }
        return;
      }
      decir(persona.frase, persona.ayuda);
      tocados.add(persona.id);
      if (tocados.size === FOTO.length) {
        ponerEstado("familia", "hecha");
      }
    });
    foto.appendChild(boton);
  }
  interior.appendChild(foto);

  // Debajo, las categorías para profundizar.
  const categorias = document.createElement("div");
  categorias.className = "categorias-familia";
  const botonFamilia = document.createElement("button");
  botonFamilia.type = "button";
  botonFamilia.className = "juego-cajon";
  botonFamilia.textContent = "Family";
  botonFamilia.addEventListener("click", () => {
    decir("We are a family! They are my family!",
      "¡Somos una familia! ¡Ellos son mi familia!");
  });
  const botonPronombres = document.createElement("button");
  botonPronombres.type = "button";
  botonPronombres.className = "juego-cajon";
  botonPronombres.textContent = "Pronouns";
  botonPronombres.addEventListener("click", () => {
    buscando = buscando === "she" ? "he" : "she";
    decir(`Who is ${buscando}? Touch the photo!`,
      `¿Quién es ${buscando === "she" ? "ella" : "él"}? ¡Toca la foto!`);
  });
  categorias.append(botonFamilia, botonPronombres);
  interior.appendChild(categorias);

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

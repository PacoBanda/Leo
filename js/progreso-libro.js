// ============================================================
// progreso-libro.js — El libro de Progreso en la estantería.
// Tu camino en árbol: cada sección con sus lecciones dentro,
// sin estrellas ni evaluación. Tocas una categoría o una
// lección hecha y se deselecciona para repetirla.
// ============================================================

import { estadoDe } from "./estado.js";
import { fijarDesbloqueo } from "./progreso.js";

// El árbol del progreso: sección y lecciones dentro.
const ARBOL = [
  { titulo: "Toy box", tituloEs: "Cajón de juguetes", lecciones: [
    ["formas", "Shapes and colours", "Formas y colores"],
    ["habitacion", "Find it!"],
    ["vehiculos", "Vehicles", "Vehículos"],
    ["munecos", "Dolls and figures", "Muñecos"],
  ] },
  { titulo: "Wardrobe", tituloEs: "El armario", lecciones: [
    ["armario", "Clothes", "La ropa"],
  ] },
  { titulo: "Window", tituloEs: "La ventana", lecciones: [
    ["ventana", "Weather, temperature and seasons", "El tiempo, la temperatura y las estaciones"],
    ["dormir", "Good night!"],
    ["manana", "Good morning!"],
  ] },
  { titulo: "Wall", tituloEs: "La pared", lecciones: [
    ["familia", "Family photo and pronouns", "Foto de familia y pronombres"],
    ["numeros", "Numbers poster", "Póster de números"],
    ["letras", "Letters poster and spelling", "Póster de letras y deletreo"],
    ["reloj", "The clock: o'clock", "El reloj: las horas en punto"],
  ] },
  { titulo: "Table", tituloEs: "La mesa", lecciones: [
    ["mesa", "Notebook, pencil, crayons and school bag", "Libreta, lápiz, colores y mochila"],
  ] },
];

// Qué hace: dibuja el árbol con el estado de cada lección.
// Recibe: el hueco donde va. Devuelve: nada.
let enEspanol = false;

function dibujarArbol(hueco) {
  hueco.innerHTML = "";
  for (const seccion of ARBOL) {
    const titulo = document.createElement("button");
    titulo.type = "button";
    titulo.className = "progreso-seccion";
    titulo.textContent = enEspanol ? seccion.tituloEs : seccion.titulo;
    titulo.title = "Tocar para repetir la categoría entera";
    titulo.addEventListener("click", () => {
      for (const [leccion] of seccion.lecciones) {
        fijarDesbloqueo(leccion, false);
      }
      dibujarArbol(hueco);
    });
    hueco.appendChild(titulo);
    for (const [leccion, nombre, nombreEs] of seccion.lecciones) {
      const estado = estadoDe(leccion);
      const fila = document.createElement("button");
      fila.type = "button";
      fila.className = `progreso-leccion progreso-${estado}`;
      fila.textContent =
        `${estado === "hecha" ? "✓" : estado === "en-curso" ? "…" : "·"} ${enEspanol && nombreEs ? nombreEs : nombre}`;
      fila.title = estado === "hecha"
        ? "Tocar para repetirla" : "";
      fila.addEventListener("click", () => {
        if (estado === "hecha") {
          fijarDesbloqueo(leccion, false);
          dibujarArbol(hueco);
        }
      });
      hueco.appendChild(fila);
    }
  }
}

// Qué hace: pone el libro de Progreso en marcha.
// Recibe: nada. Devuelve: nada.
export function iniciarLibroProgreso() {
  const panel = document.getElementById("progreso");
  const interior = document.getElementById("progreso-interior");
  document.getElementById("boton-abrir-progreso")
    .addEventListener("click", () => {
      document.getElementById("escena-interior").appendChild(panel);
      panel.hidden = false;
      dibujarArbol(interior);
    });
  document.getElementById("boton-cerrar-progreso")
    .addEventListener("click", () => { panel.hidden = true; });
  document.getElementById("boton-traducir-progreso")
    .addEventListener("click", () => {
      enEspanol = !enEspanol;
      dibujarArbol(interior);
    });
}

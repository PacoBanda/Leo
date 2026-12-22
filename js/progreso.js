// ============================================================
// progreso.js — Lo que Leo ya te ha enseñado.
// La pantalla no enseña el futuro: cada botón aparece solo
// cuando Leo te lleva a esa cosa viviendo la historia. El
// cajón de juguetes es lo primero que te enseña, y de ahí
// saldrán los juegos. Lo desbloqueado se guarda en el
// aparato para no perderse al salir.
// ============================================================

import { estadoDe, ponerEstado } from "./estado.js";

const CLAVE = "ingles-leo-desbloqueado";

// Qué hace: lee lo que Leo ya te ha enseñado.
// Recibe: nada. Devuelve: la lista de cosas desbloqueadas.
function leer() {
  try {
    return JSON.parse(localStorage.getItem(CLAVE)) || [];
  } catch {
    return [];
  }
}

// Qué hace: dice si Leo ya te ha enseñado una cosa.
// Recibe: su nombre, como "cajon" o "armario".
// Devuelve: verdadero si ya está desbloqueada.
export function desbloqueado(nombre) {
  return estadoDe(nombre) !== "sin-empezar";
}

// Qué hace: enseña en pantalla los botones de lo ya
//   desbloqueado y esconde los de lo que Leo aún no te ha
//   enseñado. Cada botón lleva data-desbloqueo con su nombre.
// Recibe: nada. Devuelve: nada.
export function aplicarDesbloqueos() {
  const lista = leer();
  document.querySelectorAll("[data-desbloqueo]").forEach((boton) => {
    boton.hidden = !lista.includes(boton.dataset.desbloqueo);
  });
  document.dispatchEvent(new Event("ingles-leo-desbloqueos"));
}

// Qué hace: Leo te ha enseñado una cosa nueva: queda guardada
//   y su botón aparece en pantalla desde ese momento.
// Recibe: su nombre. Devuelve: nada.
export function desbloquear(nombre) {
  const lista = leer();
  if (!lista.includes(nombre)) {
    lista.push(nombre);
    localStorage.setItem(CLAVE, JSON.stringify(lista));
  }
  if (estadoDe(nombre) === "sin-empezar") {
    ponerEstado(nombre, "en-curso");
  }
  aplicarDesbloqueos();
}

// Qué hace: marca o desmarca a mano una cosa como aprendida,
//   desde el panel Aprendido de configuración. Sirve para
//   probar cualquier punto sin empezar desde el principio.
// Recibe: su nombre y si queda aprendida o no.
// Devuelve: nada.
export function fijarDesbloqueo(nombre, aprendido) {
  ponerEstado(nombre, aprendido ? "en-curso" : "sin-empezar");
  let lista = leer();
  if (aprendido && !lista.includes(nombre)) lista.push(nombre);
  if (!aprendido) {
    lista = lista.filter((n) => n !== nombre);
    // Desmarcar en Aprendido también olvida lo vivido, para
    // que el diccionario deje de enseñar esas palabras.
    if (nombre === "formas") {
      localStorage.removeItem("ingles-leo-vivido-formas");
      // La cuenta de aciertos manda qué formas han entrado:
      // al desmarcar, vuelve a cero y solo hay pelotas y cubos.
      localStorage.removeItem("ingles-leo-aciertos");
      localStorage.removeItem("ingles-leo-estrellas");
      localStorage.removeItem("ingles-leo-retiradas");
    }
    if (nombre === "armario") localStorage.removeItem("ingles-leo-vivido-armario");
    if (nombre === "ventana") localStorage.removeItem("ingles-leo-vivido-ventana");
    if (nombre === "numeros") localStorage.removeItem("ingles-leo-vivido-numeros");
    if (nombre === "mesa") {
      localStorage.removeItem("ingles-leo-vivido-mesa");
    }
    if (nombre === "reloj") {
      localStorage.removeItem("ingles-leo-vivido-pared");
    }
    if (nombre === "manana") {
      localStorage.removeItem("ingles-leo-durmio-bien");
    }
    if (nombre === "dormir") {
      localStorage.removeItem("ingles-leo-vivido-dormir");
      localStorage.removeItem("ingles-leo-pijama-puesto");
      localStorage.removeItem("ingles-leo-despedida-dormir");
    }
    if (nombre === "letras") {
      localStorage.removeItem("ingles-leo-vivido-letras");
      localStorage.removeItem("ingles-leo-nombre-deletreado");
    }
  }
  localStorage.setItem(CLAVE, JSON.stringify(lista));
  aplicarDesbloqueos();
}

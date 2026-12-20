// ============================================================
// frases.js — Lo que Leo dice.
// Todo lo que Leo dice pasa por aquí: se lee en el bocadillo,
// se oye con su voz y debajo se lee la ayuda en español.
// Si tocas el bocadillo, Leo repite su última frase, sea de
// la bienvenida, de la habitación o del juego.
// ============================================================

import { hablar } from "./voz.js";
import { nombre } from "./personaje.js";
import { andamios, palabraVivida } from "./andamios.js";

// Los huecos de la página donde se lee lo que Leo dice.
const bocadillo = document.getElementById("bocadillo");
const ayuda = document.getElementById("ayuda");

// La última frase que Leo ha dicho, para poder repetirla.
let ultimaFrase = "";

// Qué hace: enseña una frase en el bocadillo sin decirla en
//   voz alta. Sirve al arrancar, porque el navegador no deja
//   hablar a Leo hasta que tocas la pantalla.
// Recibe: la frase en inglés y su ayuda en español.
// Devuelve: nada.
export function mostrar(fraseEnIngles, ayudaEnEspanol) {
  ultimaFrase = fraseEnIngles;
  // Lo que se lee lleva su nombre, se llame Leo, Lea o como
  // le hayas puesto. La voz grabada se queda como está hasta
  // grabar variantes con cada nombre.
  const frase = fraseEnIngles.replaceAll("Leo", nombre());
  const activos = andamios();
  // Andamio de texto: apagado, el bocadillo se queda en blanco
  // y solo se oye a Leo. Tocarlo sigue repitiendo la frase.
  bocadillo.classList.toggle("solo-audio", !activos.texto);
  if (activos.resaltar) {
    // La palabra nueva, resaltada: la que aún no está en tu
    // diccionario porque no la has vivido jugando.
    bocadillo.innerHTML = frase.split(" ").map((palabra) =>
      palabraVivida(palabra)
        ? palabra
        : `<mark class="palabra-nueva">${palabra}</mark>`).join(" ");
  } else {
    bocadillo.textContent = frase;
  }
  // Andamio de traducción: apagado, la ayuda desaparece.
  ayuda.hidden = !activos.traduccion;
  ayuda.textContent = ayudaEnEspanol.replaceAll("Leo", nombre());
}

// Qué hace: Leo dice una frase: se lee en el bocadillo, se oye
//   con su voz y debajo se lee la ayuda en español.
// Recibe: la frase en inglés, su ayuda en español y, si se
//   quiere, qué hacer cuando Leo termine de decirla entera.
// Devuelve: nada.
export function decir(fraseEnIngles, ayudaEnEspanol, alTerminar) {
  mostrar(fraseEnIngles, ayudaEnEspanol);
  hablar(fraseEnIngles, alTerminar);
}

// Qué hace: Leo repite la última frase que ha dicho.
// Recibe: nada. Devuelve: nada.
export function repetirUltima() {
  if (ultimaFrase) {
    hablar(ultimaFrase);
  }
}

// Tocar el bocadillo es pedirle a Leo que lo repita, sin
// necesidad de un botón de ayuda ocupando sitio.
bocadillo.addEventListener("click", repetirUltima);

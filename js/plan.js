// ============================================================
// plan.js — El plan de estudio.
// Tu botón What's next? te devuelve siempre a la siguiente
// lección que toca, según lo que ya has vivido con Leo.
// Aunque juegues libre por la habitación, el plan no se rompe.
// El plan crecerá con Leo: ventana, colegio, laberinto...
// ============================================================

import { decir } from "./frases.js";
import { desbloqueado, desbloquear } from "./progreso.js";
import { ensenarMueble, mostrarAccion } from "./habitacion.js";
import { empezarARecoger } from "./recoger.js";

// Qué hace: mira lo vivido y decide la siguiente lección.
// Recibe: nada. Devuelve: el mueble, la frase de Leo y su
//   ayuda, o la acción de recoger cuando toca recoger.
function siguienteLeccion() {
  const vividoFormas =
    localStorage.getItem("ingles-leo-vivido-formas") === "si";
  const vividoArmario =
    localStorage.getItem("ingles-leo-vivido-armario") === "si";

  if (!vividoFormas) {
    return { mueble: "toy-box",
      frase: "Let's open my toy box!",
      ayuda: "¡Vamos a abrir mi cajón de juguetes!" };
  }
  if (!desbloqueado("armario")) {
    return { recoger: true };
  }
  if (!vividoArmario) {
    return { mueble: "wardrobe",
      frase: "Let's open my wardrobe!",
      ayuda: "¡Vamos a abrir mi armario!" };
  }
  const vividoVentana =
    localStorage.getItem("ingles-leo-vivido-ventana") === "si";
  if (!vividoVentana) {
    desbloquear("ventana");
    return { mueble: "window",
      frase: "Let's open the window!",
      ayuda: "¡Vamos a abrir la ventana y asomarnos!" };
  }
  const vividoNumeros =
    localStorage.getItem("ingles-leo-vivido-numeros") === "si";
  if (!vividoNumeros) {
    desbloquear("numeros");
    return { mueble: "numbers-poster",
      frase: "Look at my numbers poster! Let's count!",
      ayuda: "¡Mira mi póster de números! ¡Vamos a contar!" };
  }
  const vividoLetras =
    localStorage.getItem("ingles-leo-vivido-letras") === "si";
  if (!vividoLetras) {
    desbloquear("letras");
    return { mueble: "letters-poster",
      frase: "Look at my letters poster!",
      ayuda: "¡Mira mi póster de letras!" };
  }
  return { mueble: "bookshelf",
    frase: "My dictionary is on the bookshelf. Open it!",
    ayuda: "Mi diccionario está en la estantería. ¡Ábrela!" };
}

// Qué hace: pone el botón del plan en marcha. Al tocarlo,
//   dices What's next? y Leo te lleva a la siguiente lección.
// Recibe: nada. Devuelve: nada.
export function iniciarPlan() {
  document.getElementById("boton-plan").addEventListener("click", () => {
    const leccion = siguienteLeccion();
    if (leccion.recoger) {
      empezarARecoger();
      return;
    }
    ensenarMueble(leccion.mueble);
    mostrarAccion(leccion.mueble);
    decir(leccion.frase, leccion.ayuda);
  });
}

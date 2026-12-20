// ============================================================
// escucha.js — Leo te escucha de verdad.
// Prueba pequeña de reconocimiento de voz del navegador:
// Leo pregunta How are you today? y tú respondes hablando,
// sin tocar botones. Si el navegador no sabe escuchar,
// Leo lo dice y se sigue como siempre.
// ============================================================

import { decir } from "./frases.js";

// Las respuestas que Leo espera, con sus variantes.
const RESPUESTAS = [
  { claves: ["happy"], reaccion: "Great! I'm happy too!",
    ayuda: "¡Genial! ¡Yo también estoy contento!" },
  { claves: ["fine", "good", "ok"], reaccion: "Good! Let's play!",
    ayuda: "¡Bien! ¡A jugar!" },
  { claves: ["tired"], reaccion: "Oh no. Let's play slowly today.",
    ayuda: "Oh, no. Hoy jugamos despacio." },
];

// Qué hace: deja el texto en minúsculas y sin signos, para
//   comparar lo oído con lo esperado.
// Recibe: el texto oído. Devuelve: el texto limpio.
function limpiar(texto) {
  return texto.toLowerCase().replace(/[^a-z ]/g, " ").trim();
}

// Qué hace: Leo pregunta cómo estás y escucha tu respuesta
//   por el micrófono. Si entiende, reacciona; si no, se ríe
//   y te pide que lo digas otra vez.
// Recibe: nada. Devuelve: nada.
function escucharRespuesta() {
  const Reconocedor = window.SpeechRecognition ||
    window.webkitSpeechRecognition;
  if (!Reconocedor) {
    decir("I can't hear you on this phone. Touch your answer!",
      "En este aparato no puedo oírte. Toca tu respuesta.");
    return;
  }
  decir("How are you today? Tell me!",
    "¿Cómo estás hoy? ¡Dímelo hablando!",
    () => {
      const oido = new Reconocedor();
      oido.lang = "en-GB";
      oido.interimResults = false;
      oido.maxAlternatives = 3;
      oido.onresult = (evento) => {
        const textos = [...evento.results[0]]
          .map((opcion) => limpiar(opcion.transcript));
        const respuesta = RESPUESTAS.find((r) =>
          textos.some((texto) =>
            r.claves.some((clave) => texto.includes(clave))));
        if (respuesta) {
          decir(respuesta.reaccion,
            `${respuesta.ayuda} Te oí: «${textos[0]}».`);
        } else {
          decir("Ha ha! I didn't understand. Say it again!",
            `¡Ja, ja! No lo he entendido. Oí: «${textos[0]}». Dilo otra vez.`);
        }
      };
      oido.onerror = () => {
        decir("I can't hear you. Touch your answer!",
          "No puedo oírte. Toca tu respuesta.");
      };
      oido.start();
    });
}

// Qué hace: pone en marcha el botón de hablar en Yo digo.
// Recibe: nada. Devuelve: nada.
export function iniciarEscucha() {
  document.getElementById("boton-hablar")
    .addEventListener("click", escucharRespuesta);
}

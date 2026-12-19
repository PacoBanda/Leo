// ============================================================
// voz.js — La voz de Leo.
// Leo habla con frases grabadas, guardadas en la carpeta
// audio, para que suene igual en cualquier aparato y sin
// internet. El mapa de frases grabadas vive en audios.js.
// Solo lo que escribes tú, como tu nombre o tu país, sigue
// con la voz del aparato de momento.
// La velocidad se ajusta en configuración y se guarda en
// el aparato: hoy despacio, mañana más rápido, como creces.
// ============================================================

import { AUDIOS } from "./audios.js";

// Dónde se guarda la velocidad elegida en el aparato.
const CLAVE_VELOCIDAD = "ingles-leo-velocidad";

// La velocidad de Leo: empieza en 0,75, despacio y claro.
let velocidad = Number(localStorage.getItem(CLAVE_VELOCIDAD)) || 0.75;

// El audio que está sonando ahora mismo, si hay alguno.
let audioEnCurso = null;

// Qué hace: dice a qué velocidad habla Leo ahora.
// Recibe: nada. Devuelve: la velocidad, como 0,75.
export function obtenerVelocidad() {
  return velocidad;
}

// Qué hace: cambia la velocidad de Leo y la guarda en el
//   aparato para la próxima vez.
// Recibe: la velocidad nueva, entre 0,5 y 1,25.
// Devuelve: nada.
export function ponerVelocidad(nueva) {
  velocidad = nueva;
  localStorage.setItem(CLAVE_VELOCIDAD, String(nueva));
}

// Qué hace: parte una frase larga en trozos grabados cuando
//   la frase entera no está grabada. Por ejemplo, un elogio
//   y después qué juguete es: dos audios seguidos.
// Recibe: la frase en inglés.
// Devuelve: la lista de trozos grabados, o null si no hay.
function trozosGrabados(frase) {
  const patrones = [
    /^(Yes! Well done!|Great job!|Perfect!|That's right!) (It is a .+\.)$/,
    /^(No, that is a .+\.) (Give me the .+, please!)$/,
    /^(No, this is the .+\.) (Touch the .+!)$/,
    /^(Well done!) (The .+ is in the toy box\.)$/,
    /^(OK!) (The .+ is in the toy box\.) (What else\?)$/,
    /^(Yes! Well done!|Great job!|Perfect!|That's right!) (This is the .+\.)$/,
    /^(Today is .+\.) (No school today!|I have school today!)$/,
    /^(I'm so happy you came!) (Today is .+\.) (No school today!|I have school today!) (Let's play!)$/,
    /^(Tomorrow is .+\.) (Let's play again tomorrow!)$/,
    /^(No, this is my .+\.) (Touch my .+!)$/,
    /^(No, these are my .+\.) (Touch my .+!)$/,
    /^(No, this is my .+\.) (Now touch my .+!)$/,
    /^(No, these are my .+\.) (Now touch my .+!)$/,
    /^(No, this is my .+\.) (Put the .+ on my .+, please!)$/,
    /^(No, these are my .+\.) (Put the .+ on my .+, please!)$/,
  ];
  for (const patron of patrones) {
    const trozos = frase.match(patron);
    if (trozos) {
      return trozos.slice(1);
    }
  }
  return null;
}

// Qué hace: reproduce un audio grabado a la velocidad
//   elegida, sin cambiar el tono de la voz.
// Recibe: la ruta del audio y qué hacer cuando termine.
// Devuelve: nada.
function reproducir(ruta, alTerminar) {
  const audio = new Audio(ruta);
  audio.playbackRate = velocidad;
  audio.preservesPitch = true;
  audioEnCurso = audio;
  let avisado = false;
  const terminar = () => {
    if (avisado) {
      return;
    }
    avisado = true;
    if (audioEnCurso === audio) {
      audioEnCurso = null;
    }
    alTerminar();
  };
  audio.onended = terminar;
  audio.onerror = terminar;
  audio.play().catch(terminar);
}

// Qué hace: busca la mejor voz en inglés que tenga el aparato,
//   para lo que escribes tú y no está grabado.
// Recibe: nada. Devuelve: la voz elegida, o null si no hay.
function buscarVozEnIngles() {
  const voces = window.speechSynthesis.getVoices();
  return voces.find((voz) => voz.lang === "en-GB") ||
    voces.find((voz) => voz.lang.startsWith("en")) || null;
}

// Qué hace: Leo dice una frase con la voz del aparato.
//   Solo para lo que no está grabado, como tu nombre.
// Recibe: la frase en inglés y qué hacer cuando termine.
// Devuelve: nada.
function hablarConElAparato(fraseEnIngles, alTerminar) {
  if (!("speechSynthesis" in window)) {
    alTerminar();
    return;
  }
  const frase = new SpeechSynthesisUtterance(fraseEnIngles);
  frase.lang = "en-GB";
  frase.rate = velocidad;
  frase.pitch = 1.3;
  const voz = buscarVozEnIngles();
  if (voz) {
    frase.voice = voz;
  }
  let avisado = false;
  const terminar = () => {
    if (!avisado) {
      avisado = true;
      alTerminar();
    }
  };
  frase.onend = terminar;
  frase.onerror = terminar;
  setTimeout(terminar, fraseEnIngles.length * 160 + 2500);
  window.speechSynthesis.speak(frase);
}

// Qué hace: Leo dice una frase en voz alta. Si está grabada,
//   suena el audio; si es una frase larga de trozos grabados,
//   suenan seguidos; y si no, la dice la voz del aparato.
// Recibe: la frase en inglés y, si se quiere, qué hacer
//   cuando Leo termine de decirla entera.
// Devuelve: nada.
export function hablar(fraseEnIngles, alTerminar) {
  const terminar = alTerminar || (() => {});

  // Si Leo estaba hablando, se calla para decir esto.
  if (audioEnCurso) {
    audioEnCurso.pause();
    audioEnCurso = null;
  }
  if ("speechSynthesis" in window) {
    window.speechSynthesis.cancel();
  }

  if (AUDIOS[fraseEnIngles]) {
    reproducir(AUDIOS[fraseEnIngles], terminar);
    return;
  }

  const trozos = trozosGrabados(fraseEnIngles);
  if (trozos && trozos.every((trozo) => AUDIOS[trozo])) {
    const decirTrozo = (posicion) => {
      if (posicion >= trozos.length) {
        terminar();
        return;
      }
      reproducir(AUDIOS[trozos[posicion]], () => decirTrozo(posicion + 1));
    };
    decirTrozo(0);
    return;
  }

  hablarConElAparato(fraseEnIngles, terminar);
}

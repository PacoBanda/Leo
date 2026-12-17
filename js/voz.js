// ============================================================
// voz.js — La voz de Leo.
// Usa la voz en inglés que ya trae el móvil o el ordenador.
// Es la voz de momento: más adelante la cambiaremos por una
// grabada o generada, más de niño, y solo habrá que tocar
// este archivo.
// ============================================================

// Qué hace: busca la mejor voz en inglés que tenga el aparato.
//   Prefiere una voz británica (en-GB) y, si no hay, cualquier
//   voz en inglés. A veces las voces tardan un poco en cargar,
//   por eso se busca en el momento de hablar y no al principio.
// Recibe: nada. Devuelve: la voz elegida, o null si no hay ninguna.
function buscarVozEnIngles() {
  const voces = window.speechSynthesis.getVoices();
  const britanica = voces.find((voz) => voz.lang === "en-GB");
  if (britanica) {
    return britanica;
  }
  const enIngles = voces.find((voz) => voz.lang.startsWith("en"));
  return enIngles || null;
}

// La frase que Leo está diciendo ahora mismo. Se guarda aquí
// porque algunos navegadores cortan el final si la frase se
// queda sin nadie que la sujete mientras suena.
let fraseEnCurso = null;

// Qué hace: Leo dice una frase en voz alta, despacio y con el
//   tono un poco agudo, para que suene más a niño y se entienda bien.
// Recibe: la frase en inglés y, si se quiere, qué hacer cuando
//   Leo termine de decirla entera. Así la siguiente frase no
//   le corta el final a esta.
// Devuelve: nada.
export function hablar(fraseEnIngles, alTerminar) {
  if (!("speechSynthesis" in window)) {
    if (alTerminar) {
      alTerminar();
    }
    return;
  }

  const frase = new SpeechSynthesisUtterance(fraseEnIngles);
  frase.lang = "en-GB";
  frase.rate = 0.85;  // Un poco más despacio de lo normal.
  frase.pitch = 1.4;  // Un poco más agudo, más de niño.

  const voz = buscarVozEnIngles();
  if (voz) {
    frase.voice = voz;
  }

  // Avisar una sola vez de que Leo ha terminado, aunque el
  // navegador avise dos veces o no avise nunca.
  let avisado = false;
  const terminar = () => {
    if (avisado) {
      return;
    }
    avisado = true;
    fraseEnCurso = null;
    if (alTerminar) {
      alTerminar();
    }
  };
  frase.onend = terminar;
  frase.onerror = terminar;
  // Red de seguridad: si el navegador no avisa del final,
  // se da la frase por terminada pasado un tiempo de sobra.
  setTimeout(terminar, fraseEnIngles.length * 140 + 2500);

  fraseEnCurso = frase;
  window.speechSynthesis.speak(frase);
}

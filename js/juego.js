// ============================================================
// juego.js — Las rondas de juego con Leo.
// Leo pide un juguete en inglés y tú lo tocas; también puedes
// preguntarle tú a él, como si le enseñaras.
// ============================================================

import { crearRonda, nombreEnIngles, nombreEnEspanol, traducir, TIPOS, tiposDisponibles } from "./juguetes.js";
import { decir } from "./frases.js";
import { ponerEstado } from "./estado.js";
import { ponerJuguetes, moverSuelo } from "./suelo.js";
import { desbloquear, desbloqueado } from "./progreso.js";
import { ensenarMueble } from "./habitacion.js";
import { empezarARecoger } from "./recoger.js";

// Cuántos juguetes hay en el suelo en cada ronda.
const JUGUETES_POR_RONDA = 4;

// Lo que Leo dice cuando aciertas.
const ELOGIOS = ["Yes! Well done!", "Great job!", "Perfect!", "That's right!"];

// El estado del juego: lo que está pasando ahora mismo.
const estado = {
  juguetes: [],        // Los juguetes que hay en el suelo.
  pedido: null,        // El juguete que Leo ha pedido.
  // Los aciertos se cuentan por dentro para que Leo crezca,
  // pero no se enseñan: esto no es una evaluación.
  aciertos: Number(localStorage.getItem("ingles-leo-aciertos")) ||
    Number(localStorage.getItem("ingles-leo-estrellas")) || 0,
  // Formas retiradas un tiempo por fallar, y rachas seguidas.
  retiradas: Number(localStorage.getItem("ingles-leo-retiradas")) || 0,
  fallosSeguidos: 0,
  aciertosSeguidos: 0,
};

// Qué hace: elige el artículo que toca en español, porque la
//   pelota es femenina y el cubo es masculino.
// Recibe: el juguete y si el artículo es definido (la/el)
//   o indefinido (una/un). Devuelve: el artículo.
function articulo(juguete, definido) {
  if (juguete.tipo === "ball" || juguete.tipo === "star") {
    return definido ? "la" : "una";
  }
  return definido ? "el" : "un";
}

// Los huecos de la página que el juego necesita tocar.
const preguntas = document.getElementById("preguntas");

// Qué hace: suma un acierto y lo guarda en el aparato para que
//   no se pierda al cerrar. No se enseña en pantalla: la cuenta
//   es solo para que el sistema sepa cuándo Leo puede crecer.
// Recibe: nada. Devuelve: nada.
function contarAcierto() {
  estado.aciertos += 1;
  localStorage.setItem("ingles-leo-aciertos", String(estado.aciertos));
}

// Qué hace: pinta en el suelo los juguetes de la ronda.
// Recibe: nada, usa los juguetes guardados en el estado.
// Devuelve: nada.
function pintarJuguetes() {
  ponerJuguetes(estado.juguetes, tocarJuguete);
}

// Qué hace: empieza una ronda nueva. Leo pone juguetes nuevos en
//   el suelo y te pide uno en inglés.
// Recibe: nada. Devuelve: nada.
function nuevaRonda() {
  preguntas.hidden = true;
  estado.juguetes = crearRonda(JUGUETES_POR_RONDA, estado.aciertos, estado.retiradas);
  const posicion = Math.floor(Math.random() * estado.juguetes.length);
  estado.pedido = estado.juguetes[posicion];
  pintarJuguetes();
  decir(
    `Give me the ${nombreEnIngles(estado.pedido)}, please!`,
    `Dame ${articulo(estado.pedido, true)} ${nombreEnEspanol(estado.pedido)}, por favor.`
  );
}

// Qué hace: responde cuando tocas un juguete. Si es el que Leo
//   pidió, te elogia, cuenta el acierto y empieza otra ronda.
//   Si no, te lo dice y te repite lo que quiere.
// Recibe: el juguete tocado y su botón en la pantalla.
// Devuelve: nada.
function tocarJuguete(juguete, boton) {
  if (!estado.pedido) {
    return;
  }
  if (juguete === estado.pedido) {
    boton.classList.add("acertado");
    const formasAntes = tiposDisponibles(estado.aciertos, estado.retiradas).length;
    contarAcierto();
    estado.fallosSeguidos = 0;
    estado.aciertosSeguidos += 1;
    // Si una forma estaba retirada y vuelven los aciertos,
    // regresa al juego.
    if (estado.retiradas > 0 && estado.aciertosSeguidos >= 3) {
      estado.retiradas -= 1;
      estado.aciertosSeguidos = 0;
      localStorage.setItem("ingles-leo-retiradas", String(estado.retiradas));
    }
    const formasAhora = tiposDisponibles(estado.aciertos, estado.retiradas);
    const formaNueva = formasAhora.length > formasAntes
      ? formasAhora[formasAhora.length - 1] : null;
    estado.aciertosSesion = (estado.aciertosSesion || 0) + 1;
    // Tras jugar un rato a las formas, Leo se cansa y nace
    // la historia de recoger: aparece su botón.
    if (estado.aciertosSesion >= 4 && !desbloqueado("recoger")) {
      desbloquear("recoger");
    }
    // Leo se cansa de las formas y propone recoger con sus
    // palabras, sin botón: la historia sigue desde su frase.
    const proponeRecoger = estado.aciertosSesion >= 4 &&
      desbloqueado("recoger") && !desbloqueado("armario") &&
      !estado.propusoRecoger;
    if (proponeRecoger) estado.propusoRecoger = true;
    const elogio = ELOGIOS[Math.floor(Math.random() * ELOGIOS.length)];
    estado.pedido = null;
    // La ronda nueva espera a que Leo termine de hablar,
    // para no cortarle el final de la frase.
    decir(
      `${elogio} It is a ${nombreEnIngles(juguete)}.`,
      `¡Muy bien! Es ${articulo(juguete, false)} ${nombreEnEspanol(juguete)}.`,
      () => {
        // Una forma nueva entra enseñándola, con su nombre.
        if (proponeRecoger) {
          document.getElementById("cajon").hidden = true;
          empezarARecoger();
        } else if (formaNueva) {
          decir(`Look! A ${formaNueva.en}!`,
            `¡Mira! ¡${formaNueva.genero === "femenino" ? "Una" : "Un"} ${formaNueva.es}!`,
            () => setTimeout(nuevaRonda, 500));
        } else {
          setTimeout(nuevaRonda, 500);
        }
      }
    );
  } else {
    estado.aciertosSeguidos = 0;
    estado.fallosSeguidos += 1;
    // Si los aciertos disminuyen, se vuelve atrás: la última
    // forma que entró se retira un tiempo, sin castigo.
    const ganadas = TIPOS.filter((tipo) => estado.aciertos >= tipo.desde).length;
    if (estado.fallosSeguidos >= 3 && ganadas - estado.retiradas > 2) {
      estado.retiradas += 1;
      estado.fallosSeguidos = 0;
      localStorage.setItem("ingles-leo-retiradas", String(estado.retiradas));
    }
    decir(
      `No, that is a ${nombreEnIngles(juguete)}. Give me the ${nombreEnIngles(estado.pedido)}, please!`,
      `No, eso es ${articulo(juguete, false)} ${nombreEnEspanol(juguete)}. Dame ${articulo(estado.pedido, true)} ${nombreEnEspanol(estado.pedido)}, por favor.`
    );
  }
}

// Qué hace: enseña las preguntas que tú le puedes hacer a Leo
//   sobre el juguete que te ha pedido, como si le enseñaras.
// Recibe: nada. Devuelve: nada.
function enseñarPreguntas() {
  if (!estado.pedido) {
    nuevaRonda();
  }
  const juguete = estado.pedido;
  const lista = [
    {
      pregunta: "What is it?",
      respuesta: `It is a ${nombreEnIngles(juguete)}.`,
      ayuda: `Es ${articulo(juguete, false)} ${nombreEnEspanol(juguete)}.`,
    },
    {
      pregunta: "What colour is it?",
      respuesta: `It is ${juguete.color}.`,
      ayuda: `Es de color ${traducir(juguete.color)}.`,
    },
    {
      pregunta: "Is it big or small?",
      respuesta: `It is ${juguete.tamano}.`,
      ayuda: `Es ${juguete.tipo === "ball" && juguete.tamano === "small" ? "pequeña" : traducir(juguete.tamano)}.`,
    },
  ];

  preguntas.innerHTML = "";
  for (const item of lista) {
    const boton = document.createElement("button");
    boton.type = "button";
    boton.textContent = item.pregunta;
    boton.addEventListener("click", () => {
      // Primero se oye tu pregunta y luego responde Leo.
      decir(item.pregunta, "Tu pregunta. Repítela en voz alta.",
        () => setTimeout(() => decir(item.respuesta, item.ayuda), 400));
    });
    preguntas.appendChild(boton);
  }
  preguntas.hidden = false;
}

// Qué hace: pone el juego en marcha: pinta unos juguetes de
//   bienvenida y conecta los botones.
// Recibe: nada. Devuelve: nada.
export function iniciarJuego() {
  estado.juguetes = crearRonda(JUGUETES_POR_RONDA, estado.aciertos, estado.retiradas);
  pintarJuguetes();

  const cajon = document.getElementById("cajon");
  // El cajón de juguetes: de aquí salen los juegos que Leo
  // te va enseñando. De momento, las formas y los colores.
  document.getElementById("boton-cajon").addEventListener("click", () => {
    // El cajón se abre donde está el cajón de verdad: el panel
    // vive dentro de la escena, junto a su mueble, y la
    // habitación se desplaza hasta él.
    document.getElementById("escena-interior").appendChild(cajon);
    document.getElementById("boton-cajon").hidden = true;
    cajon.hidden = false;
    ensenarMueble("toy-box");
    document.getElementById("boton-formas").hidden = false;
    document.getElementById("juguetes").hidden = true;
    decir("This is my toy box! Let's play shapes and colours!",
      "¡Este es mi cajón de juguetes! ¡Vamos a jugar con las formas y los colores!");
  });
  document.getElementById("boton-cerrar-cajon").addEventListener("click", () => {
    cajon.hidden = true;
  });
  document.getElementById("boton-formas").addEventListener("click", () => {
    // El juego pasa dentro del cajón abierto, como la ropa
    // dentro del armario: la tarjeta se esconde y salen los
    // juguetes dentro del cajón.
    document.getElementById("boton-formas").hidden = true;
    // Jugar a las formas es vivirlas: entran en el diccionario
    // y la estantería ya se puede abrir para descubrirlo.
    localStorage.setItem("ingles-leo-vivido-formas", "si");
      ponerEstado("formas", "hecha");
    desbloquear("diccionario");
    moverSuelo(document.querySelector(".cajon-interior"));
    document.getElementById("boton-preguntar").hidden = false;
    nuevaRonda();
  });
  document.getElementById("boton-preguntar")
    .addEventListener("click", enseñarPreguntas);
}

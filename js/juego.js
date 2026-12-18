// ============================================================
// juego.js — Las rondas de juego con Leo.
// Leo pide un juguete en inglés y tú lo tocas; también puedes
// preguntarle tú a él, como si le enseñaras.
// ============================================================

import { crearRonda, nombreEnIngles, nombreEnEspanol, traducir } from "./juguetes.js";
import { hablar } from "./voz.js";

// Cuántos juguetes hay en el suelo en cada ronda.
const JUGUETES_POR_RONDA = 4;

// Lo que Leo dice cuando aciertas.
const ELOGIOS = ["Yes! Well done!", "Great job!", "Perfect!", "That's right!"];

// El estado del juego: lo que está pasando ahora mismo.
const estado = {
  juguetes: [],        // Los juguetes que hay en el suelo.
  pedido: null,        // El juguete que Leo ha pedido.
  fraseActual: "",     // La última frase de Leo, para repetirla.
  // Los aciertos se cuentan por dentro para que Leo crezca,
  // pero no se enseñan: esto no es una evaluación.
  aciertos: Number(localStorage.getItem("ingles-leo-aciertos")) ||
    Number(localStorage.getItem("ingles-leo-estrellas")) || 0,
};

// Qué hace: elige el artículo que toca en español, porque la
//   pelota es femenina y el cubo es masculino.
// Recibe: el juguete y si el artículo es definido (la/el)
//   o indefinido (una/un). Devuelve: el artículo.
function articulo(juguete, definido) {
  if (juguete.tipo === "ball") {
    return definido ? "la" : "una";
  }
  return definido ? "el" : "un";
}

// Los huecos de la página que el juego necesita tocar.
const bocadillo = document.getElementById("bocadillo");
const ayuda = document.getElementById("ayuda");
const suelo = document.getElementById("juguetes");
const preguntas = document.getElementById("preguntas");

// Qué hace: Leo dice una frase: se lee en el bocadillo, se oye
//   con su voz y debajo se lee la ayuda en español.
// Recibe: la frase en inglés, su ayuda en español y, si se
//   quiere, qué hacer cuando Leo termine de decirla entera.
// Devuelve: nada.
function decir(fraseEnIngles, ayudaEnEspanol, alTerminar) {
  estado.fraseActual = fraseEnIngles;
  bocadillo.textContent = fraseEnIngles;
  ayuda.textContent = ayudaEnEspanol;
  hablar(fraseEnIngles, alTerminar);
}

// Qué hace: suma un acierto y lo guarda en el aparato para que
//   no se pierda al cerrar. No se enseña en pantalla: la cuenta
//   es solo para que el sistema sepa cuándo Leo puede crecer.
// Recibe: nada. Devuelve: nada.
function contarAcierto() {
  estado.aciertos += 1;
  localStorage.setItem("ingles-leo-aciertos", String(estado.aciertos));
}

// Qué hace: pinta en el suelo los juguetes de la ronda.
//   Cada juguete es un botón con su forma, su tamaño y su color.
// Recibe: nada, usa los juguetes guardados en el estado.
// Devuelve: nada.
function pintarJuguetes() {
  suelo.innerHTML = "";
  for (const juguete of estado.juguetes) {
    const boton = document.createElement("button");
    boton.type = "button";
    boton.className = [
      "juguete",
      juguete.tipo === "ball" ? "pelota" : "cubo",
      juguete.tamano === "small" ? "pequeno" : "grande",
      `color-${juguete.color}`,
    ].join(" ");
    boton.setAttribute("aria-label", nombreEnIngles(juguete));
    boton.addEventListener("click", () => tocarJuguete(juguete, boton));
    suelo.appendChild(boton);
  }
}

// Qué hace: empieza una ronda nueva. Leo pone juguetes nuevos en
//   el suelo y te pide uno en inglés.
// Recibe: nada. Devuelve: nada.
function nuevaRonda() {
  preguntas.hidden = true;
  estado.juguetes = crearRonda(JUGUETES_POR_RONDA);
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
    contarAcierto();
    const elogio = ELOGIOS[Math.floor(Math.random() * ELOGIOS.length)];
    estado.pedido = null;
    // La ronda nueva espera a que Leo termine de hablar,
    // para no cortarle el final de la frase.
    decir(
      `${elogio} It is a ${nombreEnIngles(juguete)}.`,
      `¡Muy bien! Es ${articulo(juguete, false)} ${nombreEnEspanol(juguete)}.`,
      () => setTimeout(nuevaRonda, 500)
    );
  } else {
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
  estado.juguetes = crearRonda(JUGUETES_POR_RONDA);
  pintarJuguetes();

  document.getElementById("boton-jugar")
    .addEventListener("click", nuevaRonda);
  document.getElementById("boton-escuchar")
    .addEventListener("click", () => {
      if (estado.fraseActual) {
        hablar(estado.fraseActual);
      }
    });
  document.getElementById("boton-preguntar")
    .addEventListener("click", enseñarPreguntas);
}

// ============================================================
// habitacion.js — La habitación de Leo.
// Una escena ancha que se recorre de lado a lado, con los
// muebles grandes de momento: puerta, ventana, estantería,
// armario, cama, mesa, silla y baúl de los juguetes.
// Los demás objetos irán entrando poco a poco, como crece Leo.
// Al tocar un mueble, Leo dice su nombre. Con el botón
// Find it!, Leo te pide uno y tú lo buscas recorriendo
// la habitación.
// ============================================================

import { decir } from "./frases.js";
import { desbloqueado } from "./progreso.js";

// Los muebles que hay de momento, con su nombre en inglés
// y en español. El artículo va aparte porque en español
// unos son femeninos y otros masculinos.
const MUEBLES = [
  { id: "door",      enIngles: "door",      enEspanol: "puerta",     articulo: "la" },
  { id: "window",    enIngles: "window",    enEspanol: "ventana",    articulo: "la" },
  { id: "bookshelf", enIngles: "bookshelf", enEspanol: "estantería", articulo: "la" },
  { id: "wardrobe",  enIngles: "wardrobe",  enEspanol: "armario",    articulo: "el" },
  { id: "bed",       enIngles: "bed",       enEspanol: "cama",       articulo: "la" },
  { id: "table",     enIngles: "table",     enEspanol: "mesa",       articulo: "la" },
  { id: "chair",     enIngles: "chair",     enEspanol: "silla",      articulo: "la" },
  { id: "toy-box",   enIngles: "toy box",   enEspanol: "baúl de los juguetes", articulo: "el" },
  // Los pósters están en la pared desde el principio, como en
  // la habitación de un niño de verdad. Se tocan y Leo dice
  // qué son, pero solo se abren cuando te los enseña.
  { id: "numbers-poster", enIngles: "numbers poster", enEspanol: "póster de números", articulo: "el" },
  { id: "letters-poster", enIngles: "letters poster", enEspanol: "póster de letras", articulo: "el" },
  { id: "clock", enIngles: "clock", enEspanol: "reloj", articulo: "el" },
  { id: "family-photo", enIngles: "family photo", enEspanol: "foto de familia", articulo: "la" },
];

// Lo que Leo dice cuando encuentras el mueble que te pidió.
const ELOGIOS = ["Yes! Well done!", "Great job!", "Perfect!", "That's right!"];

// El mueble que Leo ha pedido buscar, si ha pedido alguno.
let pedido = null;

// Qué hace: dibuja cada mueble con formas (un SVG), sin
//   imágenes de fuera. Cada dibujo tiene volumen y sombra,
//   como parte de la escena: un mueble no es un cuadrado.
// Recibe: el identificador del mueble.
// Devuelve: el dibujo en SVG, listo para poner en la página.
function dibujoDe(id) {
  const dibujos = {
    door: `
      <svg viewBox="0 0 150 300" role="img" aria-label="door">
        <rect x="8" y="4" width="134" height="292" rx="8" fill="#b5793f"/>
        <rect x="20" y="16" width="110" height="268" rx="6" fill="#cf9250"/>
        <rect x="36" y="34" width="78" height="96" rx="6" fill="#b5793f"/>
        <rect x="36" y="152" width="78" height="96" rx="6" fill="#b5793f"/>
        <circle cx="118" cy="154" r="9" fill="#f1c40f"/>
      </svg>`,
    window: `
      <svg viewBox="0 0 230 230" role="img" aria-label="window">
        <rect x="10" y="10" width="210" height="210" rx="10" fill="#ffffff"/>
        <rect x="24" y="24" width="182" height="182" fill="#bfe6f7"/>
        <circle cx="168" cy="66" r="24" fill="#ffd66e"/>
        <ellipse cx="76" cy="74" rx="34" ry="16" fill="#ffffff"/>
        <ellipse cx="104" cy="64" rx="26" ry="14" fill="#ffffff"/>
        <path d="M24 206 L86 140 L132 182 L168 148 L206 206 Z" fill="#8fd18a"/>
        <rect x="109" y="24" width="12" height="182" fill="#ffffff"/>
        <rect x="24" y="109" width="182" height="12" fill="#ffffff"/>
        <rect x="2" y="214" width="226" height="12" rx="5" fill="#e8d5ae"/>
        <path d="M4 4 h44 q-14 70 -6 128 q-22 10 -38 -4 z" fill="#e67e22"/>
        <path d="M226 4 h-44 q14 70 6 128 q22 10 38 -4 z" fill="#e67e22"/>
        <rect x="0" y="0" width="230" height="14" rx="7" fill="#f39c12"/>
      </svg>`,
    bookshelf: `
      <svg viewBox="0 0 190 300" role="img" aria-label="bookshelf">
        <rect x="8" y="6" width="174" height="288" rx="8" fill="#a96f35"/>
        <rect x="20" y="18" width="150" height="264" fill="#fdf3e3"/>
        <rect x="20" y="102" width="150" height="12" fill="#a96f35"/>
        <rect x="20" y="192" width="150" height="12" fill="#a96f35"/>
        <rect x="30" y="42" width="20" height="60" fill="#e74c3c"/>
        <rect x="54" y="36" width="20" height="66" fill="#3498db"/>
        <rect x="78" y="46" width="20" height="56" fill="#f1c40f"/>
        <rect x="102" y="38" width="20" height="64" fill="#2ecc71"/>
        <rect x="126" y="50" width="20" height="52" fill="#9b59b6"/>
        <rect x="34" y="132" width="20" height="60" fill="#e67e22"/>
        <rect x="58" y="126" width="20" height="66" fill="#2ecc71"/>
        <rect x="82" y="138" width="20" height="54" fill="#e74c3c"/>
        <rect x="112" y="158" width="48" height="34" rx="5" fill="#f6c89f"/>
        <rect x="30" y="222" width="20" height="60" fill="#3498db"/>
        <rect x="54" y="216" width="20" height="66" fill="#f1c40f"/>
        <rect x="78" y="228" width="20" height="54" fill="#9b59b6"/>
        <circle cx="136" cy="248" r="24" fill="#e74c3c"/>
      </svg>`,
    wardrobe: `
      <svg viewBox="0 0 215 325" role="img" aria-label="wardrobe">
        <rect x="8" y="6" width="199" height="300" rx="10" fill="#8a5a2b"/>
        <rect x="20" y="18" width="84" height="276" rx="6" fill="#a96f35"/>
        <rect x="111" y="18" width="84" height="276" rx="6" fill="#a96f35"/>
        <rect x="34" y="34" width="56" height="110" rx="6" fill="#8a5a2b"/>
        <rect x="125" y="34" width="56" height="110" rx="6" fill="#8a5a2b"/>
        <rect x="34" y="164" width="56" height="110" rx="6" fill="#8a5a2b"/>
        <rect x="125" y="164" width="56" height="110" rx="6" fill="#8a5a2b"/>
        <circle cx="96" cy="158" r="8" fill="#f1c40f"/>
        <circle cx="119" cy="158" r="8" fill="#f1c40f"/>
        <rect x="24" y="306" width="18" height="16" fill="#6e451e"/>
        <rect x="173" y="306" width="18" height="16" fill="#6e451e"/>
      </svg>`,
    bed: `
      <svg viewBox="0 0 340 185" role="img" aria-label="bed">
        <rect x="6" y="18" width="34" height="140" rx="12" fill="#a96f35"/>
        <rect x="300" y="66" width="30" height="92" rx="12" fill="#a96f35"/>
        <rect x="34" y="96" width="282" height="46" rx="12" fill="#ffffff"/>
        <path d="M120 96 h196 v34 q0 12 -12 12 h-184 z" fill="#4a90d9"/>
        <path d="M120 96 h196 v16 h-196 z" fill="#6aa9e4"/>
        <path d="M170 118 l4 9 10 1 -7 7 2 10 -9 -5 -9 5 2 -10 -7 -7 10 -1 z" fill="#ffd66e"/>
        <path d="M232 126 l4 9 10 1 -7 7 2 10 -9 -5 -9 5 2 -10 -7 -7 10 -1 z" fill="#ffd66e"/>
        <path d="M282 112 l4 9 10 1 -7 7 2 10 -9 -5 -9 5 2 -10 -7 -7 10 -1 z" fill="#ffd66e"/>
        <rect x="48" y="72" width="76" height="38" rx="16" fill="#ffffff"/>
        <rect x="34" y="140" width="282" height="14" fill="#8a5a2b"/>
        <rect x="48" y="154" width="16" height="24" fill="#6e451e"/>
        <rect x="286" y="154" width="16" height="24" fill="#6e451e"/>
      </svg>`,
    table: `
      <svg viewBox="0 0 235 180" role="img" aria-label="table">
        <rect x="6" y="34" width="223" height="22" rx="9" fill="#cf9250"/>
        <rect x="6" y="34" width="223" height="9" rx="4" fill="#e2ac6b"/>
        <rect x="28" y="56" width="18" height="112" fill="#a96f35"/>
        <rect x="189" y="56" width="18" height="112" fill="#a96f35"/>
        <rect x="70" y="8" width="58" height="26" rx="4" fill="#e74c3c"/>
        <rect x="78" y="14" width="42" height="5" fill="#ffffff"/>
        <rect x="78" y="23" width="42" height="5" fill="#ffffff"/>
        <path d="M168 34 l7 -24 h26 l7 24 z" fill="#f1c40f"/>
        <rect x="184" y="34" width="8" height="8" fill="#33302a"/>
      </svg>`,
    chair: `
      <svg viewBox="0 0 135 195" role="img" aria-label="chair">
        <rect x="24" y="8" width="16" height="92" rx="7" fill="#a96f35"/>
        <rect x="95" y="8" width="16" height="92" rx="7" fill="#a96f35"/>
        <rect x="24" y="22" width="87" height="20" rx="9" fill="#cf9250"/>
        <rect x="24" y="56" width="87" height="20" rx="9" fill="#cf9250"/>
        <rect x="10" y="96" width="115" height="20" rx="9" fill="#e67e22"/>
        <rect x="22" y="116" width="15" height="70" fill="#a96f35"/>
        <rect x="98" y="116" width="15" height="70" fill="#a96f35"/>
      </svg>`,
    "toy-box": `
      <svg viewBox="0 0 150 125" role="img" aria-label="toy box">
        <circle cx="42" cy="34" r="22" fill="#e74c3c"/>
        <rect x="78" y="14" width="42" height="42" rx="7" fill="#3498db"
              transform="rotate(14 99 35)"/>
        <path d="M14 52 h122 l-10 62 q-1 8 -10 8 h-82 q-9 0 -10 -8 z" fill="#2ecc71"/>
        <rect x="8" y="42" width="134" height="18" rx="8" fill="#27ae60"/>
        <rect x="62" y="78" width="26" height="18" rx="5" fill="#f1c40f"/>
      </svg>`,
  };
  dibujos["numbers-poster"] = `
      <svg viewBox="0 0 180 220" role="img" aria-label="numbers poster">
        <rect x="6" y="6" width="168" height="208" rx="8" fill="#ffffff" stroke="#e67e22" stroke-width="6"/>
        <text x="90" y="48" text-anchor="middle" font-size="34" font-weight="bold" fill="#e67e22">123</text>
        <text x="90" y="102" text-anchor="middle" font-size="34" font-weight="bold" fill="#3498db">456</text>
        <text x="90" y="156" text-anchor="middle" font-size="34" font-weight="bold" fill="#27ae60">789</text>
        <text x="90" y="202" text-anchor="middle" font-size="30" font-weight="bold" fill="#9b59b6">10</text>
      </svg>`;
  dibujos["letters-poster"] = `
      <svg viewBox="0 0 180 220" role="img" aria-label="letters poster">
        <rect x="6" y="6" width="168" height="208" rx="8" fill="#ffffff" stroke="#7d3c98" stroke-width="6"/>
        <text x="90" y="58" text-anchor="middle" font-size="40" font-weight="bold" fill="#7d3c98">ABC</text>
        <text x="90" y="118" text-anchor="middle" font-size="40" font-weight="bold" fill="#e74c3c">DEF</text>
        <text x="90" y="178" text-anchor="middle" font-size="40" font-weight="bold" fill="#2e86c1">GHI</text>
      </svg>`;
  dibujos["clock"] = `
      <svg viewBox="0 0 140 140" role="img" aria-label="clock">
        <circle cx="70" cy="70" r="62" fill="#ffffff" stroke="#e74c3c" stroke-width="10"/>
        <circle cx="70" cy="70" r="7" fill="#33302a"/>
        <line x1="70" y1="70" x2="70" y2="30" stroke="#33302a" stroke-width="7" stroke-linecap="round"/>
        <line x1="70" y1="70" x2="98" y2="84" stroke="#33302a" stroke-width="7" stroke-linecap="round"/>
        <text x="70" y="28" text-anchor="middle" font-size="20" font-weight="bold" fill="#e74c3c">12</text>
        <text x="116" y="78" text-anchor="middle" font-size="20" font-weight="bold" fill="#e74c3c">3</text>
        <text x="70" y="126" text-anchor="middle" font-size="20" font-weight="bold" fill="#e74c3c">6</text>
        <text x="24" y="78" text-anchor="middle" font-size="20" font-weight="bold" fill="#e74c3c">9</text>
      </svg>`;
  dibujos["family-photo"] = `
      <svg viewBox="0 0 220 180" role="img" aria-label="family photo">
        <rect x="6" y="6" width="208" height="168" rx="8" fill="#fdf3e3" stroke="#b7791f" stroke-width="10"/>
        <circle cx="62" cy="62" r="20" fill="#f7c59f"/>
        <path d="M38 150 v-38 q0-24 24-24 t24 24 v38 z" fill="#e84393"/>
        <circle cx="158" cy="58" r="22" fill="#f7c59f"/>
        <path d="M132 150 v-40 q0-26 26-26 t26 26 v40 z" fill="#3498db"/>
        <circle cx="96" cy="104" r="14" fill="#f7c59f"/>
        <path d="M80 150 v-24 q0-16 16-16 t16 16 v24 z" fill="#f39c12"/>
        <circle cx="128" cy="108" r="12" fill="#f7c59f"/>
        <path d="M114 150 v-20 q0-14 14-14 t14 14 v20 z" fill="#27ae60"/>
      </svg>`;
  return dibujos[id] || "";
}


// Qué hace: dibuja el fondo de la habitación, como una
//   ilustración: pared azul con nubes y estrellas, banderines
//   de colores, suelo de madera con tablones en perspectiva
//   y una alfombra redonda. Es solo decoración, no se toca:
//   los muebles van encima y siguen siendo piezas separadas.
// Recibe: nada. Devuelve: el dibujo en SVG de toda la escena.
function dibujoDeFondo() {
  // Las nubes y estrellas de la pared, repartidas por la escena.
  let cielo = "";
  const nubes = [120, 700, 1180, 1620, 1950];
  for (const x of nubes) {
    cielo += `<ellipse cx="${x}" cy="70" rx="52" ry="20" fill="#ffffff" opacity="0.75"/>
              <ellipse cx="${x + 38}" cy="56" rx="36" ry="17" fill="#ffffff" opacity="0.75"/>`;
  }
  const estrellas = [420, 940, 1400, 1820, 620, 1520];
  for (const [i, x] of estrellas.entries()) {
    const y = 60 + (i % 3) * 52;
    cielo += `<path d="M${x} ${y - 13} l4 9 10 1 -7 7 2 10 -9 -5 -9 5 2 -10 -7 -7 10 -1 z"
                    fill="#ffd66e" opacity="0.9"/>`;
  }

  // Los banderines de colores colgando de una cuerda.
  let banderines = `<path d="M470 26 Q 760 92 1050 26" fill="none"
                           stroke="#ffffff" stroke-width="4"/>`;
  const colores = ["#e74c3c", "#f1c40f", "#2ecc71", "#3498db", "#e67e22", "#9b59b6"];
  for (let i = 0; i < 9; i++) {
    const x = 505 + i * 62;
    const y = 40 + Math.sin((i / 8) * Math.PI) * 34;
    banderines += `<path d="M${x} ${y} h44 l-22 46 z" fill="${colores[i % colores.length]}"/>`;
  }

  // Los tablones del suelo, con líneas que se abren hacia ti
  // para que parezca que entras en la habitación.
  let tablones = "";
  for (let x = -300; x <= 2350; x += 150) {
    tablones += `<line x1="${x + 420}" y1="470" x2="${x}" y2="620"
                       stroke="#c98d4e" stroke-width="5"/>`;
  }
  for (const y of [500, 540, 585]) {
    tablones += `<line x1="0" y1="${y}" x2="2050" y2="${y}"
                       stroke="#c98d4e" stroke-width="4" opacity="0.7"/>`;
  }

  return `
    <svg class="decoracion" viewBox="0 0 2050 620" preserveAspectRatio="none"
         aria-hidden="true">
      <!-- La pared azul y su parte baja más clara -->
      <rect x="0" y="0" width="2050" height="470" fill="#a8d8ea"/>
      <rect x="0" y="360" width="2050" height="110" fill="#cdeefb"/>
      ${cielo}
      ${banderines}
      <!-- El suelo de madera -->
      <rect x="0" y="470" width="2050" height="150" fill="#e0aa68"/>
      ${tablones}
      <rect x="0" y="458" width="2050" height="14" fill="#ffffff"/>
      <!-- La alfombra redonda, delante de la cama -->
      <ellipse cx="1245" cy="565" rx="270" ry="46" fill="#9b59b6"/>
      <ellipse cx="1245" cy="565" rx="215" ry="35" fill="#c39bd3"/>
      <ellipse cx="1245" cy="565" rx="150" ry="24" fill="#a8d8ea"/>
      <!-- Otra alfombra pequeña junto a la mesa -->
      <ellipse cx="1660" cy="575" rx="170" ry="32" fill="#e67e22"/>
      <ellipse cx="1660" cy="575" rx="120" ry="21" fill="#f5b041"/>
    </svg>`;
}

// Qué hace: responde cuando tocas un mueble. Si Leo había
//   pedido buscar uno y es ese, te elogia y te pide otro.
//   Si es otro, te dice qué es y te repite lo que busca.
//   Si no había pedido ninguno, solo te dice su nombre.
// Recibe: el mueble tocado y su botón en la escena.
// Devuelve: nada.
function tocarMueble(mueble, boton) {
  if (pedido && mueble.id === pedido.id) {
    boton.classList.add("acertado");
    const elogio = ELOGIOS[Math.floor(Math.random() * ELOGIOS.length)];
    pedido = null;
    // El siguiente mueble se pide cuando Leo termina de
    // hablar, para no cortarle el final de la frase.
    decir(
      `${elogio} This is the ${mueble.enIngles}.`,
      `¡Muy bien! ${mueble.articulo === "la" ? "Esta es la" : "Este es el"} ${mueble.enEspanol}.`,
      () => setTimeout(pedirUnMueble, 500)
    );
    return;
  }

  if (pedido) {
    decir(
      `No, this is the ${mueble.enIngles}. Touch the ${pedido.enIngles}!`,
      `No, ${mueble.articulo === "la" ? "esta es la" : "este es el"} ${mueble.enEspanol}. ¡Toca ${pedido.articulo} ${pedido.enEspanol}!`
    );
    return;
  }

  decir(
    `This is the ${mueble.enIngles}.`,
    `${mueble.articulo === "la" ? "Esta es la" : "Este es el"} ${mueble.enEspanol}.`
  );
  mostrarAccion(mueble.id);
}

// Qué hace: enseña el texto de acción encima de un mueble,
//   solo si Leo ya te lo ha enseñado. La habitación es el
//   menú: se accede desde cada objeto, sin botones fuera.
// Recibe: el identificador del mueble. Devuelve: nada.
const ACCIONES = {
  "toy-box": ["boton-cajon", "cajon"],
  wardrobe: ["boton-armario", "armario"],
  bed: ["boton-cama", "dormir"],
  bookshelf: ["boton-diccionario", "diccionario"],
  window: ["boton-ventana", "ventana"],
  "numbers-poster": ["boton-numeros", "numeros"],
  "letters-poster": ["boton-letras", "letras"],
  clock: ["boton-reloj", "reloj"],
  table: ["boton-mesa", "mesa"],
  "family-photo": ["boton-abrir-familia", "familia"],
};

// Qué hace: deja fijos los carteles de abrir de todo lo que
//   Leo ya te ha presentado. Tocar el mueble sigue haciendo
//   que Leo lo nombre; abrir es un solo toque en su cartel.
// Recibe: nada. Devuelve: nada.
export function accionesFijas() {
  const panelAbierto = ["cajon", "armario", "diccionario", "ventana",
    "numeros", "letras", "dormir", "reloj", "mesa", "familia",
    "progreso"].some((id) => {
      const panel = document.getElementById(id);
      return panel && !panel.hidden;
    });
  for (const [boton, nombre] of Object.values(ACCIONES)) {
    document.getElementById(boton).hidden =
      panelAbierto || !desbloqueado(nombre);
  }
  // En la cama, dos carteles: buenas noches y buenos días,
  // para volver a cada lección cuando quieras.
  document.getElementById("boton-sol").hidden =
    panelAbierto || !desbloqueado("manana");
  document.getElementById("boton-luna").hidden =
    panelAbierto || !desbloqueado("dormir");
}

export function mostrarAccion(id) {
  accionesFijas();
}

// Qué hace: Leo te pide que busques un mueble recorriendo
//   la habitación de lado a lado.
// Recibe: nada. Devuelve: nada.
function pedirUnMueble() {
  const buscables = MUEBLES.filter((m) =>
    !m.id.endsWith("-poster") && m.id !== "clock");
  let elegido = buscables[Math.floor(Math.random() * buscables.length)];
  // Que no te pida dos veces seguidas el mismo mueble.
  while (pedido && elegido.id === pedido.id) {
    elegido = buscables[Math.floor(Math.random() * buscables.length)];
  }
  pedido = elegido;
  document.getElementById("boton-aburrido").hidden = false;
  for (const boton of document.querySelectorAll(".mueble.acertado")) {
    boton.classList.remove("acertado");
  }
  decir(
    `Touch the ${pedido.enIngles}!`,
    `¡Toca ${pedido.articulo} ${pedido.enEspanol}! Recorre la habitación de lado a lado.`
  );
}

// Qué hace: Leo te enseña un mueble de su habitación: la
//   escena se desplaza hasta él y el mueble se ilumina
//   señalándolo, para que sepas qué es antes de que aparezca
//   su botón.
// Recibe: el identificador del mueble. Devuelve: nada.
export function ensenarMueble(id) {
  const escena = document.getElementById("escena");
  const mueble = document.querySelector(`.mueble-${id}`);
  if (!mueble) return;
  escena.scrollTo({
    left: mueble.offsetLeft - escena.clientWidth / 2 + mueble.clientWidth / 2,
    behavior: "smooth",
  });
  mueble.classList.add("senalado");
  setTimeout(() => mueble.classList.remove("senalado"), 3500);
}

// Qué hace: pone la habitación en marcha: dibuja los muebles
//   en la escena y conecta el botón Find it!
// Recibe: nada. Devuelve: nada.
export function iniciarHabitacion() {
  const interior = document.getElementById("escena-interior");
  interior.insertAdjacentHTML("afterbegin", dibujoDeFondo());

  for (const mueble of MUEBLES) {
    const boton = document.createElement("button");
    boton.type = "button";
    boton.className = `mueble mueble-${mueble.id}`;
    boton.innerHTML = dibujoDe(mueble.id);
    boton.setAttribute("aria-label", mueble.enIngles);
    boton.addEventListener("click", () => tocarMueble(mueble, boton));
    interior.appendChild(boton);
  }

  // Find it! es un juego más del cajón: al elegirlo, el cajón
  // se cierra y Leo te pide buscar un mueble por la habitación.
  document.getElementById("boton-buscar").addEventListener("click", () => {
    document.getElementById("cajon").hidden = true;
    pedirUnMueble();
  });

  // Tu salida del juego, en tu grupo porque la dices tú:
  // I'm bored! y Leo lo cierra sin castigo.
  document.getElementById("boton-aburrido").addEventListener("click", () => {
    pedido = null;
    document.getElementById("boton-aburrido").hidden = true;
    document.querySelectorAll(".mueble.acertado")
      .forEach((mueble) => mueble.classList.remove("acertado"));
    decir("OK! Let's do something else.",
      "¡Vale! Vamos a hacer otra cosa.");
  });

  // Los carteles fijos de lo ya presentado, desde el principio
  // y cada vez que Leo enseña algo nuevo.
  accionesFijas();
  document.addEventListener("ingles-leo-desbloqueos", accionesFijas);
  document.addEventListener("click", () => setTimeout(accionesFijas, 50));
}

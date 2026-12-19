// ============================================================
// leo.js — El dibujo del personaje.
// Se dibuja con formas (un SVG), sin imágenes de fuera: así
// la app no depende de ningún archivo de foto y el día que
// crezca solo habrá que cambiar este dibujo.
// El cuerpo va dividido en partes claras —cabeza, tronco,
// cadera, piernas y pies—, como lo dibujó Paco, para que
// cada prenda caiga en su sitio: la camiseta en el tronco,
// el pantalón y la falda en la cadera y las piernas, las
// botas en los pies. Es tocable por partes para aprender el
// cuerpo sobre él mismo, y lleva un hueco para la ropa que
// se pone cuando se lo pides.
// ============================================================

// Qué hace: dibuja al personaje con los brazos bajados,
//   natural, niño o niña según la elección de configuración.
// Recibe: el hueco de la página donde va (el div #leo) y el
//   género, "nino" o "nina".
// Devuelve: nada, queda dibujado en su hueco.
export function dibujarLeo(hueco, genero = "nino") {
  const esNina = genero === "nina";
  hueco.innerHTML = `
    <svg viewBox="0 0 170 250" role="img" aria-label="Leo">
      <!-- Las piernas -->
      <rect x="63" y="166" width="17" height="50" rx="7" fill="#4a6fa5"/>
      <rect x="90" y="166" width="17" height="50" rx="7" fill="#4a6fa5"/>

      <!-- Los pies, con sus zapatos -->
      <ellipse cx="66" cy="222" rx="16" ry="9" fill="#e74c3c"/>
      <ellipse cx="104" cy="222" rx="16" ry="9" fill="#e74c3c"/>

      <!-- La cadera: pantalón si es niño, falda si es niña -->
      ${esNina
        ? `<path d="M56 136 h58 l12 34 q1 7 -7 7 h-68 q-8 0 -7 -7 z" fill="#e84393"/>`
        : `<rect x="55" y="136" width="60" height="36" rx="8" fill="#4a6fa5"/>`}

      <!-- El tronco: camiseta verde si es niño, rosa si es niña -->
      <rect x="55" y="80" width="60" height="60" rx="16"
            fill="${esNina ? "#fd79a8" : "#2ecc71"}"/>

      <!-- Los brazos, bajados -->
      <rect x="36" y="86" width="15" height="56" rx="7" fill="#f6c89f"
            transform="rotate(10 43 86)"/>
      <circle cx="34" cy="146" r="11" fill="#f6c89f"/>
      <rect x="119" y="86" width="15" height="56" rx="7" fill="#f6c89f"
            transform="rotate(-10 127 86)"/>
      <circle cx="136" cy="146" r="11" fill="#f6c89f"/>

      <!-- El pelo largo por detrás, si es niña -->
      ${esNina
        ? `<path d="M44 122 q-8 -88 41 -90 q49 2 41 90 q-13 8 -21 0 q6 -62 -20 -64 q-26 2 -20 64 q-8 8 -21 0 z" fill="#7a4a21"/>`
        : ""}

      <!-- La cabeza -->
      <circle cx="85" cy="44" r="40" fill="#f6c89f"/>

      <!-- El pelo: corto si es niño, flequillo y lazo si es niña -->
      ${esNina
        ? `<path d="M45 46 a40 40 0 0 1 80 0 q-9 -21 -40 -21 q-31 0 -40 21 z" fill="#7a4a21"/>
           <path d="M85 10 l-19 -11 q-4 11 4 19 z M85 10 l19 -11 q4 11 -4 19 z" fill="#e84393"/>
           <circle cx="85" cy="10" r="7" fill="#fd79a8"/>`
        : `<path d="M45 44 a40 40 0 0 1 80 0 l0 -6 a40 32 0 0 0 -80 0 z"
            fill="#7a4a21"/>`}

      <!-- Los ojos, las mejillas y la sonrisa -->
      <circle cx="70" cy="46" r="5" fill="#33302a"/>
      <circle cx="100" cy="46" r="5" fill="#33302a"/>
      <circle cx="59" cy="59" r="7" fill="#f2a18c" opacity="0.75"/>
      <circle cx="111" cy="59" r="7" fill="#f2a18c" opacity="0.75"/>
      <path d="M71 61 q14 12 28 0" fill="none" stroke="#33302a"
            stroke-width="4" stroke-linecap="round"/>

      <!-- La ropa que se pone cuando se lo pides.
           La dibuja js/armario.js en este hueco. -->
      <g id="ropa-puesta"></g>

      <!-- Las partes del cuerpo, tocables en el propio
           personaje. Van invisibles encima del dibujo y las
           escucha js/armario.js -->
      <rect class="zona-cuerpo" data-parte="legs" x="54" y="164" width="62" height="52" rx="10"/>
      <rect class="zona-cuerpo" data-parte="feet" x="42" y="212" width="86" height="24" rx="10"/>
      <rect class="zona-cuerpo" data-parte="tummy" x="53" y="78" width="64" height="64" rx="16"/>
      <circle class="zona-cuerpo" data-parte="hands" cx="34" cy="146" r="17"/>
      <circle class="zona-cuerpo" data-parte="hands" cx="136" cy="146" r="17"/>
      <circle class="zona-cuerpo" data-parte="head" cx="85" cy="44" r="41"/>
    </svg>
  `;
}

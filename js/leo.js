// ============================================================
// leo.js — El dibujo de Leo.
// Leo se dibuja con formas (un SVG), sin imágenes de fuera:
// así la app no depende de ningún archivo de foto y el día
// que Leo crezca solo habrá que cambiar este dibujo.
// Leo es tocable por partes —cabeza, manos, barriga, piernas
// y pies— para aprender el cuerpo sobre él mismo, y lleva un
// hueco para la ropa que se pone cuando se lo pides.
// ============================================================

// Qué hace: dibuja a Leo con los brazos bajados, natural.
// Recibe: el hueco de la página donde va Leo (el div #leo).
// Devuelve: nada, Leo queda dibujado en su hueco.
export function dibujarLeo(hueco, genero = "nino") {
  hueco.innerHTML = `
    <svg viewBox="0 0 170 210" role="img" aria-label="Leo">
      <!-- Las piernas y los zapatos -->
      <rect x="62" y="150" width="16" height="38" rx="7" fill="#4a6fa5"/>
      <rect x="92" y="150" width="16" height="38" rx="7" fill="#4a6fa5"/>
      <ellipse cx="66" cy="194" rx="15" ry="8" fill="#e74c3c"/>
      <ellipse cx="104" cy="194" rx="15" ry="8" fill="#e74c3c"/>

      <!-- El cuerpo: una camiseta verde si es niño, un
           vestido si es niña -->
      ${genero === "nina"
        ? `<path d="M58 96 h54 l10 44 q1 8 -8 8 h-58 q-9 0 -8 -8 z" fill="#e84393"/>
           <rect x="58" y="96" width="54" height="16" rx="8" fill="#fd79a8"/>`
        : `<rect x="52" y="98" width="66" height="62" rx="18" fill="#2ecc71"/>`}

      <!-- El brazo izquierdo, bajado -->
      <rect x="34" y="104" width="15" height="46" rx="7" fill="#f6c89f"
            transform="rotate(14 41 104)"/>
      <circle cx="30" cy="148" r="11" fill="#f6c89f"/>

      <!-- El brazo derecho, bajado como el izquierdo -->
      <rect x="121" y="104" width="15" height="46" rx="7" fill="#f6c89f"
            transform="rotate(-14 129 104)"/>
      <circle cx="140" cy="148" r="11" fill="#f6c89f"/>

      <!-- El pelo largo por detrás, si es niña -->
      ${genero === "nina"
        ? `<path d="M42 118 q-8 -84 43 -86 q51 2 43 86 q-14 8 -22 0 q6 -58 -21 -60 q-27 2 -21 60 q-8 8 -22 0 z" fill="#7a4a21"/>`
        : ""}

      <!-- La cabeza -->
      <circle cx="85" cy="58" r="42" fill="#f6c89f"/>

      <!-- El pelo: corto si es niño, largo con lazo si es niña -->
      ${genero === "nina"
        ? `<path d="M43 58 a42 42 0 0 1 84 0 q-10 -22 -42 -22 q-32 0 -42 22 z" fill="#7a4a21"/>
           <path d="M85 20 l-20 -12 q-4 12 4 20 z M85 20 l20 -12 q4 12 -4 20 z" fill="#e84393"/>
           <circle cx="85" cy="20" r="7" fill="#fd79a8"/>`
        : `<path d="M43 56 a42 42 0 0 1 84 0 l0 -6 a42 34 0 0 0 -84 0 z"
            fill="#7a4a21"/>`}

      <!-- Los ojos -->
      <circle cx="69" cy="60" r="5" fill="#33302a"/>
      <circle cx="101" cy="60" r="5" fill="#33302a"/>

      <!-- Las mejillas -->
      <circle cx="57" cy="74" r="7" fill="#f2a18c" opacity="0.75"/>
      <circle cx="113" cy="74" r="7" fill="#f2a18c" opacity="0.75"/>

      <!-- La sonrisa -->
      <path d="M70 76 q15 13 30 0" fill="none" stroke="#33302a"
            stroke-width="4" stroke-linecap="round"/>

      <!-- La ropa que Leo se pone cuando se lo pides.
           La dibuja js/armario.js en este hueco. -->
      <g id="ropa-puesta"></g>

      <!-- Las partes del cuerpo, tocables en el propio Leo.
           Van invisibles encima del dibujo y las escucha
           js/armario.js -->
      <rect class="zona-cuerpo" data-parte="legs" x="56" y="148" width="58" height="40" rx="10"/>
      <rect class="zona-cuerpo" data-parte="feet" x="42" y="184" width="92" height="22" rx="10"/>
      <rect class="zona-cuerpo" data-parte="tummy" x="50" y="96" width="70" height="64" rx="18"/>
      <circle class="zona-cuerpo" data-parte="hands" cx="30" cy="148" r="17"/>
      <circle class="zona-cuerpo" data-parte="hands" cx="140" cy="148" r="17"/>
      <circle class="zona-cuerpo" data-parte="head" cx="85" cy="58" r="43"/>
    </svg>
  `;
}

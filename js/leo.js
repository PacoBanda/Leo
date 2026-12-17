// ============================================================
// leo.js — El dibujo de Leo.
// Leo se dibuja con formas (un SVG), sin imágenes de fuera:
// así la app no depende de ningún archivo de foto y el día
// que Leo crezca solo habrá que cambiar este dibujo.
// ============================================================

// Qué hace: dibuja a Leo saludando con una mano.
// Recibe: el hueco de la página donde va Leo (el div #leo).
// Devuelve: nada, Leo queda dibujado en su hueco.
export function dibujarLeo(hueco) {
  hueco.innerHTML = `
    <svg viewBox="0 0 170 210" role="img" aria-label="Leo">
      <!-- Las piernas y los zapatos -->
      <rect x="62" y="150" width="16" height="38" rx="7" fill="#4a6fa5"/>
      <rect x="92" y="150" width="16" height="38" rx="7" fill="#4a6fa5"/>
      <ellipse cx="66" cy="194" rx="15" ry="8" fill="#e74c3c"/>
      <ellipse cx="104" cy="194" rx="15" ry="8" fill="#e74c3c"/>

      <!-- El cuerpo: una camiseta verde -->
      <rect x="52" y="98" width="66" height="62" rx="18" fill="#2ecc71"/>

      <!-- El brazo izquierdo, bajado -->
      <rect x="34" y="104" width="15" height="46" rx="7" fill="#f6c89f"
            transform="rotate(14 41 104)"/>

      <!-- El brazo derecho, levantado saludando -->
      <rect x="122" y="58" width="15" height="50" rx="7" fill="#f6c89f"
            transform="rotate(-24 129 108)"/>
      <circle cx="145" cy="52" r="11" fill="#f6c89f"/>

      <!-- La cabeza -->
      <circle cx="85" cy="58" r="42" fill="#f6c89f"/>

      <!-- El pelo -->
      <path d="M43 56 a42 42 0 0 1 84 0 l0 -6 a42 34 0 0 0 -84 0 z"
            fill="#7a4a21"/>

      <!-- Los ojos -->
      <circle cx="69" cy="60" r="5" fill="#33302a"/>
      <circle cx="101" cy="60" r="5" fill="#33302a"/>

      <!-- Las mejillas -->
      <circle cx="57" cy="74" r="7" fill="#f2a18c" opacity="0.75"/>
      <circle cx="113" cy="74" r="7" fill="#f2a18c" opacity="0.75"/>

      <!-- La sonrisa -->
      <path d="M70 76 q15 13 30 0" fill="none" stroke="#33302a"
            stroke-width="4" stroke-linecap="round"/>
    </svg>
  `;
}

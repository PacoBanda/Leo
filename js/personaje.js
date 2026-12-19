// ============================================================
// personaje.js — Quién te acompaña aprendiendo.
// En configuración eliges si tu compañero es niño o niña y
// cómo se llama: Leo, Lea o el nombre que quieras. Algunas
// cosas variarán con la elección, como la ropa del armario.
// La elección se guarda en el aparato.
// ============================================================

const CLAVE_GENERO = "ingles-leo-genero";
const CLAVE_NOMBRE = "ingles-leo-personaje-nombre";

// Qué hace: dice si tu compañero es niño o niña.
// Recibe: nada. Devuelve: "nino" o "nina".
export function genero() {
  return localStorage.getItem(CLAVE_GENERO) || "nino";
}

// Qué hace: dice cómo se llama tu compañero. Si nunca lo has
//   cambiado, Leo si es niño y Lea si es niña.
// Recibe: nada. Devuelve: su nombre.
export function nombre() {
  return localStorage.getItem(CLAVE_NOMBRE) ||
    (genero() === "nina" ? "Lea" : "Leo");
}

// Qué hace: guarda si es niño o niña. Si el nombre era el de
//   serie, cambia con él: Leo pasa a Lea y al revés.
// Recibe: "nino" o "nina". Devuelve: nada.
export function ponerGenero(nuevo) {
  const anterior = nombre();
  localStorage.setItem(CLAVE_GENERO, nuevo);
  if (anterior === "Leo" || anterior === "Lea") {
    localStorage.removeItem(CLAVE_NOMBRE);
  }
}

// Qué hace: guarda el nombre que le has puesto.
// Recibe: el nombre. Devuelve: nada.
export function ponerNombre(nuevo) {
  const limpio = nuevo.trim();
  if (limpio) localStorage.setItem(CLAVE_NOMBRE, limpio);
  else localStorage.removeItem(CLAVE_NOMBRE);
}

// Qué hace: pone su nombre en los sitios fijos de la página:
//   el título, los grupos y los botones que lo nombran.
// Recibe: nada. Devuelve: nada.
export function aplicarNombre() {
  document.title = `${nombre()} — Play with me!`;
  document.querySelectorAll("[data-nombre]").forEach((hueco) => {
    hueco.textContent = nombre();
  });
}

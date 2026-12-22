// ============================================================
// estado.js — El progreso de Leo en un solo sitio.
// Cada lección guarda su estado: sin-empezar, en-curso o
// hecha, y su nivel dentro de su sección, para que cada
// sitio crezca cuando Leo tenga más nivel: el reloj a y
// cuarto y AM/PM, el armario con más prendas, el cajón con
// vehículos, los números a ordinales, cientos y millares.
// Lo guardado con las claves viejas se convierte la primera
// vez, sin perder el progreso de nadie.
// ============================================================

const CLAVE = "ingles-leo-estado";

// Las lecciones en el orden de la ruta de hoy, tal cual.
export const LECCIONES = [
  "habitacion", "cajon", "formas", "recoger", "armario",
  "diccionario", "ventana", "numeros", "letras", "dormir",
  "mesa", "reloj", "manana", "pared", "familia",
];

// Qué hace: lee el estado guardado, convirtiendo las claves
//   viejas la primera vez.
// Recibe: nada. Devuelve: el objeto de estado.
export function leerEstado() {
  try {
    const guardado = JSON.parse(localStorage.getItem(CLAVE) || "null");
    if (guardado) return guardado;
  } catch { /* estado roto: se convierte desde las claves viejas */ }
  const estado = {};
  for (const leccion of LECCIONES) {
    estado[leccion] = { estado: "sin-empezar", nivel: 1 };
  }
  const desbloqueadas = JSON.parse(
    localStorage.getItem("ingles-leo-desbloqueado") || "[]");
  for (const nombre of desbloqueadas) {
    if (estado[nombre]) estado[nombre].estado = "en-curso";
  }
  const vividas = {
    formas: "ingles-leo-vivido-formas",
    armario: "ingles-leo-vivido-armario",
    ventana: "ingles-leo-vivido-ventana",
    numeros: "ingles-leo-vivido-numeros",
    letras: "ingles-leo-vivido-letras",
    dormir: "ingles-leo-vivido-dormir",
    mesa: "ingles-leo-vivido-mesa",
    reloj: "ingles-leo-vivido-pared",
    manana: "ingles-leo-durmio-bien",
  };
  for (const [leccion, clave] of Object.entries(vividas)) {
    if (localStorage.getItem(clave) === "si") {
      estado[leccion].estado = "hecha";
    }
  }
  guardarEstado(estado);
  return estado;
}

// Qué hace: guarda el estado entero.
// Recibe: el objeto de estado. Devuelve: nada.
export function guardarEstado(estado) {
  localStorage.setItem(CLAVE, JSON.stringify(estado));
}

// Qué hace: dice el estado de una lección.
// Recibe: su nombre. Devuelve: sin-empezar, en-curso o hecha.
export function estadoDe(leccion) {
  return leerEstado()[leccion]?.estado || "sin-empezar";
}

// Qué hace: cambia el estado de una lección y lo guarda.
// Recibe: su nombre y el estado nuevo. Devuelve: nada.
export function ponerEstado(leccion, nuevo) {
  const estado = leerEstado();
  if (!estado[leccion]) estado[leccion] = { estado: "sin-empezar", nivel: 1 };
  estado[leccion].estado = nuevo;
  if (nuevo === "hecha") {
    // Para el saludo de mañana: qué se aprendió y cuándo.
    estado.ultimaHecha = { leccion,
      fecha: new Date().toISOString().slice(0, 10) };
  }
  guardarEstado(estado);
  window.dispatchEvent(new Event("ingles-leo-desbloqueos"));
}

// Qué hace: dice qué lección se hizo ayer, para el saludo.
// Recibe: nada. Devuelve: su nombre o nada.
export function hechaAyer() {
  const ultima = leerEstado().ultimaHecha;
  if (!ultima) return null;
  const ayer = new Date(Date.now() - 86400000)
    .toISOString().slice(0, 10);
  return ultima.fecha === ayer ? ultima.leccion : null;
}

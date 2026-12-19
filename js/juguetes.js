// ============================================================
// juguetes.js — Los datos de los juguetes de Leo.
// Aquí no se pinta nada en pantalla: solo se guardan los
// juguetes posibles y se preparan los de cada ronda.
// ============================================================

// Los colores que Leo sabe decir, en inglés y en español.
export const COLORES = [
  { en: "red",    es: "rojo",     esFemenino: "roja" },
  { en: "blue",   es: "azul",     esFemenino: "azul" },
  { en: "yellow", es: "amarillo", esFemenino: "amarilla" },
  { en: "green",  es: "verde",    esFemenino: "verde" },
  { en: "orange", es: "naranja",  esFemenino: "naranja" },
  { en: "purple", es: "morado",   esFemenino: "morada" },
];

// Los tipos de juguete. Empieza con pelotas y cubos, y con
// los aciertos entran formas nuevas de una en una: triángulo,
// estrella y rombo. El género sirve para que la ayuda diga
// "pelota roja" y "cubo rojo".
export const TIPOS = [
  { en: "ball",     es: "pelota",   genero: "femenino",  desde: 0 },
  { en: "cube",     es: "cubo",     genero: "masculino", desde: 0 },
  { en: "triangle", es: "triángulo", genero: "masculino", desde: 6 },
  { en: "star",     es: "estrella", genero: "femenino",  desde: 14 },
  { en: "diamond",  es: "rombo",    genero: "masculino", desde: 24 },
];

// Qué hace: dice qué formas están en juego según los aciertos
//   que llevas y las que se han retirado un tiempo por fallar.
// Recibe: los aciertos y cuántas formas retiradas hay.
// Devuelve: los tipos disponibles ahora.
export function tiposDisponibles(aciertos, retiradas = 0) {
  const ganadas = TIPOS.filter((tipo) => aciertos >= tipo.desde);
  return ganadas.slice(0, Math.max(2, ganadas.length - retiradas));
}

// Los tamaños: pequeño y grande.
export const TAMANOS = [
  { en: "small", es: "pequeño", esFemenino: "pequeña" },
  { en: "big",   es: "grande",  esFemenino: "grande" },
];

// Qué hace: elige un elemento al azar de una lista.
// Recibe: la lista. Devuelve: uno de sus elementos.
function elegirAlAzar(lista) {
  const posicion = Math.floor(Math.random() * lista.length);
  return lista[posicion];
}

// Qué hace: crea un juguete al azar, combinando tipo, tamaño y color.
// Recibe: nada. Devuelve: un juguete, por ejemplo
//   { tipo: "ball", tamano: "small", color: "red" }
function crearJuguete(tipos) {
  return {
    tipo: elegirAlAzar(tipos).en,
    tamano: elegirAlAzar(TAMANOS).en,
    color: elegirAlAzar(COLORES).en,
  };
}

// Qué hace: prepara los juguetes de una ronda, sin repetir ninguno,
//   para que cuando Leo pida uno solo haya una respuesta buena.
// Recibe: cuántos juguetes queremos en el suelo.
// Devuelve: la lista de juguetes de la ronda.
export function crearRonda(cantidad, aciertos = 0, retiradas = 0) {
  const tipos = tiposDisponibles(aciertos, retiradas);
  const ronda = [];
  while (ronda.length < cantidad) {
    const juguete = crearJuguete(tipos);
    const yaEsta = ronda.some((otro) =>
      otro.tipo === juguete.tipo &&
      otro.tamano === juguete.tamano &&
      otro.color === juguete.color
    );
    if (!yaEsta) {
      ronda.push(juguete);
    }
  }
  return ronda;
}

// Qué hace: dice el nombre completo de un juguete en inglés,
//   en el orden en que lo dicen ellos: tamaño, color y tipo.
// Recibe: un juguete. Devuelve: por ejemplo, "small red ball".
export function nombreEnIngles(juguete) {
  return `${juguete.tamano} ${juguete.color} ${juguete.tipo}`;
}

// Qué hace: traduce una palabra de Leo al español, para la ayuda.
// Recibe: la palabra en inglés ("red", "ball", "small"...).
// Devuelve: su traducción, o la misma palabra si no la conoce.
export function traducir(palabraEnIngles) {
  const todas = [...COLORES, ...TIPOS, ...TAMANOS];
  const encontrada = todas.find((pareja) => pareja.en === palabraEnIngles);
  return encontrada ? encontrada.es : palabraEnIngles;
}

// Qué hace: dice el nombre completo de un juguete en español,
//   para la ayuda que se lee debajo del bocadillo.
// Recibe: un juguete. Devuelve: por ejemplo, "pelota roja pequeña".
export function nombreEnEspanol(juguete) {
  const tipo = TIPOS.find((pareja) => pareja.en === juguete.tipo);
  const color = COLORES.find((pareja) => pareja.en === juguete.color);
  const tamano = TAMANOS.find((pareja) => pareja.en === juguete.tamano);
  if (tipo.genero === "femenino") {
    return `${tipo.es} ${color.esFemenino} ${tamano.esFemenino}`;
  }
  return `${tipo.es} ${color.es} ${tamano.es}`;
}

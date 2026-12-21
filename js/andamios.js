// ============================================================
// andamios.js — Los andamios del aprendizaje, en configuración.
// Ver lo que Leo dice o solo oírlo, ver la traducción o no, y
// resaltar la palabra nueva. Empiezan encendidos y cada uno
// se quita a su ritmo conforme se aprende. Se guardan en el
// aparato, como el resto del progreso.
// ============================================================

const CLAVE = "ingles-leo-andamios";

// Qué hace: lee los andamios guardados. Sin guardar nada,
//   todos encendidos, como hasta ahora.
// Recibe: nada. Devuelve: { texto, traduccion, resaltar }.
export function andamios() {
  try {
    return { texto: true, traduccion: true, resaltar: true,
      ...JSON.parse(localStorage.getItem(CLAVE) || "{}") };
  } catch {
    return { texto: true, traduccion: true, resaltar: true };
  }
}

// Qué hace: guarda un andamio encendido o apagado.
// Recibe: su nombre y si está encendido. Devuelve: nada.
export function fijarAndamio(nombre, encendido) {
  const actuales = andamios();
  actuales[nombre] = encendido;
  localStorage.setItem(CLAVE, JSON.stringify(actuales));
}

// Las palabras ya vividas, las mismas del diccionario: las de
// cada categoría entran cuando esa categoría se ha vivido.
const PALABRAS_POR_CATEGORIA = {
  "vivido-formas": ["red", "blue", "yellow", "green", "orange",
    "purple", "pink", "ball", "cube", "triangle", "star", "shapes", "colours", "colors",
    "diamond", "small", "big"],
  habitacion: ["door", "window", "bookshelf", "wardrobe", "bed",
    "table", "chair", "toy", "box"],
  "vivido-ventana": ["sunny", "rainy", "cloudy", "snowy",
    "windy", "weather", "raining", "snowing", "hot", "cold",
    "warm", "spring", "summer", "autumn", "winter"],
  "vivido-numeros": ["one", "two", "three", "four", "five",
    "six", "seven", "eight", "nine", "ten", "numbers", "count"],
  "vivido-armario": ["hat", "gloves", "t-shirt", "jumper", "coat",
    "wellington", "boots", "socks", "trousers", "skirt", "head",
    "hands", "tummy", "legs", "feet"],
  "vivido-letras": ["letters", "letter", "spell", "clue", "next"],
  "vivido-dormir": ["pyjamas", "pillow", "blanket", "teddy", "bear",
    "lamp", "clock", "light", "night", "bedtime", "soft"],
};

// Las palabras de andar por casa que Leo dice desde el primer
// día y no se resaltan nunca.
const PALABRAS_DE_SIEMPRE = ["hello", "goodbye", "bye", "please",
  "thank", "you", "yes", "no", "ok", "leo", "lea", "my", "me",
  "i", "the", "a", "an", "is", "are", "this", "that", "it",
  "let's", "lets", "play", "playing", "good", "great", "job",
  "well", "done", "morning", "afternoon", "evening", "name",
  "what", "what's", "and", "with", "to", "in", "on", "open",
  "close", "touch", "give", "put", "ha", "again", "try",
  "look", "see", "now", "today", "tomorrow", "how", "your",
  "from", "where", "happy", "fine", "tired", "love", "like",
  "want", "show", "clean", "room", "find", "bored", "something",
  "else", "other", "very", "so", "too", "can", "do", "don't",
  "not", "if", "when", "for", "of", "at", "here", "there"];

// Qué hace: dice si una palabra ya la has vivido con Leo.
// Recibe: la palabra en inglés. Devuelve: sí o no.
export function palabraVivida(palabra) {
  const limpia = palabra.toLowerCase().replace(/[^a-z'-]/g, "");
  if (!limpia || PALABRAS_DE_SIEMPRE.includes(limpia)) return true;
  for (const [categoria, palabras] of Object.entries(PALABRAS_POR_CATEGORIA)) {
    const vivida = categoria.startsWith("vivido-")
      ? localStorage.getItem(`ingles-leo-${categoria}`) === "si"
      : (JSON.parse(localStorage.getItem("ingles-leo-desbloqueado") || "[]")
          .includes(categoria));
    if (vivida && palabras.includes(limpia)) return true;
  }
  return false;
}

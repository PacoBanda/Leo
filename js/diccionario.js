// ============================================================
// diccionario.js — Las palabras que ya has vivido con Leo.
// El diccionario no enseña palabras nuevas: guarda las que
// Leo ya te ha enseñado jugando, por categorías. Cada palabra
// lleva su traducción y su audio al tocarla, grabado una vez
// para el diccionario y para encadenar frases mañana.
// La estantería se puede abrir tras jugar a las formas, y
// ahí el usuario descubre el diccionario por su cuenta.
// ============================================================

import { decir } from "./frases.js";
import { hablar } from "./voz.js";
import { desbloqueado } from "./progreso.js";
import { ensenarMueble } from "./habitacion.js";
import { genero } from "./personaje.js";

// Las categorías y sus palabras. Cada categoría nace de una
// cosa que Leo ya te ha enseñado: sin eso, no se ve.
const CATEGORIAS = [
  { titulo: "Colours · Colores", desde: "vivido-formas", palabras: [
    ["red", "rojo"], ["blue", "azul"], ["yellow", "amarillo"],
    ["green", "verde"], ["orange", "naranja"], ["purple", "morado"],
    ["pink", "rosa"],
  ]},
  { titulo: "Shapes · Formas", desde: "vivido-formas", palabras: [
    ["ball", "pelota"], ["cube", "cubo"], ["triangle", "triángulo"],
    ["star", "estrella"], ["diamond", "rombo"],
  ]},
  { titulo: "Sizes · Tamaños", desde: "vivido-formas", palabras: [
    ["small", "pequeño"], ["big", "grande"],
  ]},
  { titulo: "My room · Mi habitación", desde: "habitacion", palabras: [
    ["door", "puerta"], ["window", "ventana"], ["bookshelf", "estantería"],
    ["wardrobe", "armario"], ["bed", "cama"], ["table", "mesa"],
    ["chair", "silla"], ["toy box", "cajón de juguetes"],
  ]},
  { titulo: "Clothes · Ropa", desde: "vivido-armario", palabras: [
    ["hat", "gorro"], ["gloves", "guantes"], ["T-shirt", "camiseta"],
    ["jumper", "jersey"], ["coat", "chaqueta"],
    ["wellington boots", "botas de agua"], ["socks", "calcetines"],
    ["trousers", "pantalones"], ["pyjamas", "pijama"],
  ]},
  { titulo: "Weather · El tiempo", desde: "vivido-ventana", palabras: [
    ["sunny", "soleado"], ["rainy", "lluvioso"], ["cloudy", "nublado"],
    ["snowy", "nevado"], ["windy", "ventoso"], ["weather", "tiempo"],
    ["hot", "calor"], ["cold", "frío"], ["warm", "templado"],
    ["spring", "primavera"], ["summer", "verano"],
    ["autumn", "otoño"], ["winter", "invierno"],
  ]},
  { titulo: "Numbers · Números", desde: "vivido-numeros", palabras: [
    ["one", "uno"], ["two", "dos"], ["three", "tres"], ["four", "cuatro"],
    ["five", "cinco"], ["six", "seis"], ["seven", "siete"],
    ["eight", "ocho"], ["nine", "nueve"], ["ten", "diez"],
  ]},
  { titulo: "Letters · Letras", desde: "vivido-letras", palabras: [
    ["apple", "manzana"], ["cat", "gato"], ["dog", "perro"],
    ["egg", "huevo"], ["fish", "pez"], ["lion", "león"],
    ["moon", "luna"], ["sun", "sol"], ["umbrella", "paraguas"],
  ]},
  { titulo: "Bedtime · Dormir", desde: "vivido-dormir", palabras: [
    ["pyjamas", "pijama"], ["pillow", "almohada"],
    ["blanket", "manta"], ["teddy bear", "osito"],
    ["lamp", "lámpara"], ["clock", "reloj"],
    ["light", "luz"], ["night", "noche"],
    ["moon", "luna"], ["stars", "estrellas"],
    ["dream", "sueño"], ["lovely", "bonito"], ["flying", "volando"],
  ]},
  { titulo: "Family · Familia", desde: "familia", palabras: [
    ["mum", "madre"], ["dad", "padre"], ["baby", "bebé"],
    ["family", "familia"], ["beautiful", "guapa"],
    ["strong", "fuerte"], ["crying", "llorando"],
    ["he", "él"], ["she", "ella"], ["we", "nosotros"],
    ["they", "ellos"],
  ]},
  { titulo: "My body · Mi cuerpo", desde: "vivido-armario", palabras: [
    ["head", "cabeza"], ["hands", "manos"], ["tummy", "barriga"],
    ["legs", "piernas"], ["feet", "pies"],
  ]},
];

// Qué hace: pinta el diccionario con las categorías que ya
//   has vivido. La falda solo está en el de la niña.
// Recibe: el hueco donde va. Devuelve: nada.
function pintarDiccionario(interior) {
  interior.innerHTML = "";
  for (const categoria of CATEGORIAS) {
    // Lo vivido de verdad: las formas, tras jugarlas; la ropa,
    // tras abrir el armario. Tenerlo desbloqueado no basta.
    const vivido = categoria.desde.startsWith("vivido-")
      ? localStorage.getItem(`ingles-leo-${categoria.desde}`) === "si"
      : desbloqueado(categoria.desde);
    if (!vivido) continue;
    const titulo = document.createElement("p");
    titulo.className = "categoria-diccionario";
    titulo.textContent = categoria.titulo;
    interior.appendChild(titulo);

    const lista = document.createElement("div");
    lista.className = "palabras-diccionario";
    let palabras = [...categoria.palabras];
    // El rosa entra con la falda de la niña.
    if (categoria.titulo.startsWith("Colours") && genero() !== "nina") {
      palabras = palabras.filter(([en]) => en !== "pink");
    }
    if (categoria.titulo.startsWith("Clothes") && genero() === "nina") {
      palabras.push(["skirt", "falda"]);
    }
    for (const [enIngles, enEspanol] of palabras) {
      const boton = document.createElement("button");
      boton.type = "button";
      boton.className = "palabra-diccionario";
      boton.innerHTML = `<strong>${enIngles}</strong><span>${enEspanol}</span>`;
      boton.addEventListener("click", () => hablar(enIngles));
      lista.appendChild(boton);
    }
    interior.appendChild(lista);
  }
}

// Qué hace: pone el diccionario en marcha. Se abre donde está
//   la estantería, como el cajón y el armario donde están.
// Recibe: nada. Devuelve: nada.
export function iniciarDiccionario() {
  const panel = document.getElementById("diccionario");
  const interior = document.getElementById("diccionario-interior");

  document.getElementById("boton-diccionario").addEventListener("click", () => {
    document.getElementById("escena-interior").appendChild(panel);
    interior.hidden = true;
    document.getElementById("boton-diccionario").hidden = true;
    panel.hidden = false;
    ensenarMueble("bookshelf");
    decir("This is my bookshelf!",
      "¡Esta es mi estantería! Aquí está mi diccionario y, más adelante, mis cuentos.");
  });
  document.getElementById("boton-abrir-diccionario").addEventListener("click", () => {
    pintarDiccionario(interior);
    interior.hidden = false;
    decir("This is my dictionary!",
      "¡Este es mi diccionario! Toca una palabra para oírla.");
  });
  document.getElementById("boton-cerrar-diccionario")
    .addEventListener("click", () => { panel.hidden = true; });
}

// Qué hace: devuelve las palabras de una sola palabra que ya
//   están en tu diccionario, para deletrearlas en el póster
//   de letras. Ni una que aún no hayas vivido.
// Recibe: nada. Devuelve: lista de palabras en inglés.
export function palabrasDelDiccionario() {
  const palabras = [];
  for (const categoria of CATEGORIAS) {
    if (categoria.titulo.startsWith("Letters")) continue;
    const vivido = categoria.desde.startsWith("vivido-")
      ? localStorage.getItem(`ingles-leo-${categoria.desde}`) === "si"
      : desbloqueado(categoria.desde);
    if (!vivido) continue;
    for (const [enIngles] of categoria.palabras) {
      if (/^[a-z]+$/.test(enIngles)) palabras.push(enIngles);
    }
  }
  return palabras;
}

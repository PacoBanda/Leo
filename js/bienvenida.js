// ============================================================
// bienvenida.js — La conversación de bienvenida con Leo.
// La primera vez es un diálogo por turnos: Leo se presenta,
// pregunta tu nombre y de dónde vienes, y se sorprende de lo
// lejos que está España. Eres su amigo que viene de España.
// Las siguientes veces te saluda según la hora: buenos días,
// tardes o noche.
// ============================================================

import { hablar } from "./voz.js";

// Dónde se guarda tu nombre en el aparato, para saludarte
// por tu nombre cada vez que vuelvas.
const CLAVE_NOMBRE = "ingles-leo-nombre";

// Países que en español se escriben distinto que en inglés.
// Si escribes el nombre en español, Leo te corrige riéndose,
// sin ofender, y te deja intentarlo otra vez.
const PAISES_EN_ESPANOL = {
  espana: "Spain",
  francia: "France",
  italia: "Italy",
  alemania: "Germany",
  inglaterra: "England",
  escocia: "Scotland",
  gales: "Wales",
  irlanda: "Ireland",
  holanda: "Holland",
  belgica: "Belgium",
  suiza: "Switzerland",
  austria: "Austria",
  suecia: "Sweden",
  noruega: "Norway",
  dinamarca: "Denmark",
  finlandia: "Finland",
  grecia: "Greece",
  turquia: "Turkey",
  rusia: "Russia",
  mejico: "Mexico",
  mexico: "Mexico",
  argentina: "Argentina",
  chile: "Chile",
  peru: "Peru",
  colombia: "Colombia",
  venezuela: "Venezuela",
  ecuador: "Ecuador",
  bolivia: "Bolivia",
  paraguay: "Paraguay",
  uruguay: "Uruguay",
  cuba: "Cuba",
};

// Los huecos de la página que la bienvenida necesita tocar.
const bocadillo = document.getElementById("bocadillo");
const ayuda = document.getElementById("ayuda");
const panel = document.getElementById("bienvenida");
const etiquetaNombre = document.getElementById("etiqueta-nombre");
const campoNombre = document.getElementById("nombre-amigo");
const botonSaludar = document.getElementById("boton-saludar");
const etiquetaPais = document.getElementById("etiqueta-pais");
const campoPais = document.getElementById("pais-amigo");
const botonPais = document.getElementById("boton-pais");

// Qué hace: elige el saludo que toca según la hora del aparato.
// Recibe: nada. Devuelve: el saludo en inglés y en español.
function saludoSegunLaHora() {
  const hora = new Date().getHours();
  if (hora < 12) {
    return { enIngles: "Good morning", enEspanol: "Buenos días" };
  }
  if (hora < 20) {
    return { enIngles: "Good afternoon", enEspanol: "Buenas tardes" };
  }
  return { enIngles: "Good evening", enEspanol: "Buenas noches" };
}

// Qué hace: Leo dice una frase: se lee en el bocadillo, se oye
//   con su voz y debajo se lee la ayuda en español.
// Recibe: la frase en inglés, su ayuda en español y, si se
//   quiere, qué hacer cuando Leo termine de decirla entera.
// Devuelve: nada.
function decir(fraseEnIngles, ayudaEnEspanol, alTerminar) {
  bocadillo.textContent = fraseEnIngles;
  ayuda.textContent = ayudaEnEspanol;
  hablar(fraseEnIngles, alTerminar);
}

// Qué hace: quita acentos y mayúsculas para comparar el país
//   escrito con la lista de países en español.
// Recibe: el texto escrito. Devuelve: el texto simplificado.
function simplificar(texto) {
  return texto
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/ñ/g, "n");
}

// Qué hace: la conversación de la primera vez, por turnos.
//   Leo se presenta y pregunta tu nombre; tú lo escribes y lo
//   dices en voz alta. Después pregunta de dónde vienes; tú
//   respondes que de España y Leo se sorprende de lo lejos
//   que está. Al terminar, el panel se esconde y a jugar.
// Recibe: nada. Devuelve: nada.
function primeraConversacion() {
  bocadillo.textContent = "Hello! My name is Leo.";
  ayuda.textContent = "¡Hola! Me llamo Leo. Toca el botón para saludarle.";

  botonSaludar.addEventListener("click", () => {
    botonSaludar.hidden = true;
    decir(
      "Hello! My name is Leo. What's your name?",
      "¡Hola! Me llamo Leo. ¿Cómo te llamas?",
      () => {
        etiquetaNombre.hidden = false;
        campoNombre.hidden = false;
        campoNombre.focus();
        botonSaludar.textContent = "My name is...";
        botonSaludar.hidden = false;
        ayuda.textContent = "Escribe tu nombre, dilo en voz alta y toca el botón.";
        botonSaludar.onclick = preguntarDeDondeVienes;
      }
    );
  }, { once: true });
}

// Qué hace: segundo turno. Leo se alegra de conocerte y te
//   pregunta de dónde vienes; escribes tu país en inglés,
//   lo dices en voz alta y Leo reacciona.
// Recibe: nada. Devuelve: nada.
function preguntarDeDondeVienes() {
  const tuNombre = campoNombre.value.trim() || "friend";
  localStorage.setItem(CLAVE_NOMBRE, tuNombre);
  etiquetaNombre.hidden = true;
  campoNombre.hidden = true;
  botonSaludar.hidden = true;

  decir(
    `Nice to meet you, ${tuNombre}! Where are you from?`,
    `¡Encantado de conocerte, ${tuNombre}! ¿De dónde eres?`,
    () => {
      etiquetaPais.hidden = false;
      campoPais.hidden = false;
      campoPais.focus();
      botonPais.hidden = false;
      ayuda.textContent = "Escribe tu país en inglés, dilo en voz alta y toca el botón.";
      let yaCorregido = false;
      botonPais.onclick = () => {
        const pais = campoPais.value.trim() || "Spain";
        const paisEnIngles = PAISES_EN_ESPANOL[simplificar(pais)];

        // Si lo has escrito en español, Leo se ríe un poco,
        // sin ofender, te dice cómo se dice en inglés y te
        // deja escribirlo otra vez. Solo corrige una vez:
        // si vuelve a salir en español, sigue sin castigo.
        if (paisEnIngles && simplificar(pais) !== simplificar(paisEnIngles)
            && !yaCorregido) {
          yaCorregido = true;
          botonPais.hidden = true;
          decir(
            `Ha ha! ${pais}? In English we say ${paisEnIngles}. Try again!`,
            `¡Ja, ja! ¿${pais}? En inglés se dice ${paisEnIngles}. ¡Inténtalo otra vez!`,
            () => {
              campoPais.value = "";
              campoPais.focus();
              botonPais.hidden = false;
              ayuda.textContent = "Escríbelo en inglés, dilo en voz alta y toca el botón.";
            }
          );
          return;
        }

        const paisBonito = paisEnIngles ||
          pais.charAt(0).toUpperCase() + pais.slice(1);
        localStorage.setItem("ingles-leo-pais", paisBonito);
        etiquetaPais.hidden = true;
        campoPais.hidden = true;
        botonPais.hidden = true;
        decir(
          `Wow! ${paisBonito}! That's very far away! I live here. This is my room. Let's play!`,
          `¡Guau! ¡${paisBonito}! ¡Eso está muy lejos! Yo vivo aquí. Esta es mi habitación. ¡Vamos a jugar!`,
          () => { panel.hidden = true; }
        );
      };
    }
  );
}

// Qué hace: prepara la bienvenida. Si Leo ya sabe tu nombre, te
//   saluda por tu nombre según la hora. Si es la primera vez,
//   empieza la conversación de presentación. El saludo se oye
//   al tocar el botón, porque el navegador no deja hablar a Leo
//   hasta que tocas la pantalla.
// Recibe: nada. Devuelve: nada.
export function iniciarBienvenida() {
  const nombre = localStorage.getItem(CLAVE_NOMBRE);
  const saludo = saludoSegunLaHora();

  if (!nombre) {
    primeraConversacion();
    return;
  }

  bocadillo.textContent = `${saludo.enIngles}, ${nombre}!`;
  ayuda.textContent = `¡${saludo.enEspanol}, ${nombre}!`;
  botonSaludar.addEventListener("click", () => {
    decir(
      `${saludo.enIngles}, ${nombre}! Let's play in my room!`,
      `¡${saludo.enEspanol}, ${nombre}! ¡Vamos a jugar en mi habitación!`,
      () => { panel.hidden = true; }
    );
  });
}

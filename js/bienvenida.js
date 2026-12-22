// ============================================================
// bienvenida.js — La conversación de bienvenida con Leo.
// La primera vez es un diálogo por turnos: Leo se presenta,
// pregunta tu nombre y de dónde vienes, y se sorprende de lo
// lejos que está España. Eres su amigo que viene de España.
// Las siguientes veces la bienvenida está viva: te saluda
// según la hora, dice lo contento que está de que vengas y
// el día de hoy de verdad, te pregunta cómo estás y reacciona
// según le respondas. Los días entran viviendo el calendario,
// uno en cada visita, sin lección de los siete de golpe.
// ============================================================

import { decir, mostrar } from "./frases.js";
import { desbloquear } from "./progreso.js";
import { hechaAyer } from "./estado.js";
import { ensenarMueble, mostrarAccion } from "./habitacion.js";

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
const ayuda = document.getElementById("ayuda");
const panel = document.getElementById("bienvenida");
const etiquetaNombre = document.getElementById("etiqueta-nombre");
const campoNombre = document.getElementById("nombre-amigo");
const botonSaludar = document.getElementById("boton-saludar");
const etiquetaPais = document.getElementById("etiqueta-pais");
const campoPais = document.getElementById("pais-amigo");
const botonPais = document.getElementById("boton-pais");
const animos = document.getElementById("animos");

// Los días de la semana, en inglés y en español, empezando
// en domingo porque así los cuenta el aparato.
const DIAS = [
  { enIngles: "Sunday", enEspanol: "domingo" },
  { enIngles: "Monday", enEspanol: "lunes" },
  { enIngles: "Tuesday", enEspanol: "martes" },
  { enIngles: "Wednesday", enEspanol: "miércoles" },
  { enIngles: "Thursday", enEspanol: "jueves" },
  { enIngles: "Friday", enEspanol: "viernes" },
  { enIngles: "Saturday", enEspanol: "sábado" },
];

// Qué hace: dice el día de hoy de verdad y si Leo tiene
//   colegio o no, según sea diario o fin de semana.
// Recibe: nada.
// Devuelve: la frase en inglés y en español.
function fraseDelDia() {
  const hoy = new Date().getDay();
  const dia = DIAS[hoy];
  const finDeSemana = hoy === 0 || hoy === 6;
  return {
    enIngles: `Today is ${dia.enIngles}. ` +
      (finDeSemana ? "No school today!" : "I have school today!"),
    enEspanol: `Hoy es ${dia.enEspanol}. ` +
      (finDeSemana ? "¡Hoy no hay colegio!" : "¡Hoy tengo colegio!"),
  };
}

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
  mostrar("Hello! My name is Leo.",
    "¡Hola! Me llamo Leo. Toca el botón para saludarle.");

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
          `Wow! ${paisBonito}! That's very far away! I live here. This is my room.`,
          `¡Guau! ¡${paisBonito}! ¡Eso está muy lejos! Yo vivo aquí. Esta es mi habitación.`,
          () => {
            // Leo te enseña su habitación recorriéndola y se
            // para en su cajón de juguetes, señalándolo, antes
            // de que aparezca su botón.
            ensenarMueble("window");
            const dia = fraseDelDia();
            decir(
              `I'm so happy you came! ${dia.enIngles}`,
              `¡Qué contento estoy de que vengas! ${dia.enEspanol}`,
              () => {
                ensenarMueble("toy-box");
                decir(
                  "This is my toy box! Let's play!",
                  "¡Este es mi cajón de juguetes! ¡Vamos a jugar!",
                  () => {
                    panel.hidden = true;
                    // Ya te ha enseñado su habitación y su cajón:
                    // desde ahora aparecen sus botones.
                    desbloquear("habitacion");
                    desbloquear("cajon");
                    desbloquear("formas");
                    mostrarAccion("toy-box");
                  }
                );
              }
            );
          }
        );
      };
    }
  );
}

// Qué hace: prepara la bienvenida. Si Leo ya sabe tu nombre,
//   la bienvenida está viva: saludo según la hora, ánimos, el
//   día de hoy y cómo estás. Si es la primera vez,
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

  // Si ya te conoce, lo que te enseñó ya quedó guardado en
  // su momento. Aquí no se desbloquea nada: Aprendido manda.

  mostrar(`${saludo.enIngles}, ${nombre}!`,
    `¡${saludo.enEspanol}, ${nombre}! Toca el botón para saludarle.`);
  botonSaludar.addEventListener("click", () => {
    botonSaludar.hidden = true;
    decir(
      `${saludo.enIngles}, ${nombre}! I'm so happy you came!`,
      `¡${saludo.enEspanol}, ${nombre}! ¡Qué contento estoy de que vengas!`,
      () => {
        const dia = fraseDelDia();
        decir(dia.enIngles, dia.enEspanol, () => {
          // Cada nuevo día, el saludo recuerda lo de ayer con
          // una frase corta nueva y su significado.
          const ayer = hechaAyer();
          const temas = {
            formas: ["shapes and colours", "las formas y los colores"],
            armario: ["the clothes", "la ropa"],
            ventana: ["the weather", "el tiempo"],
            numeros: ["the numbers", "los números"],
            letras: ["the letters", "las letras"],
            dormir: ["bedtime", "la hora de dormir"],
            mesa: ["the table", "la mesa"],
            reloj: ["the clock", "el reloj"],
          };
          if (ayer && temas[ayer]) {
            decir(`Yesterday we had a great time learning ${temas[ayer][0]}!`,
              `¡Ayer lo pasamos genial aprendiendo ${temas[ayer][1]}!`,
              () => decir("How are you today?", "¿Cómo estás hoy?", () => {
                animos.hidden = false;
                ayuda.textContent =
                  "Elige cómo estás, dilo en voz alta y toca tu frase.";
              }));
            return;
          }
          // Si anoche se despidió para dormir, Leo lo recuerda
          // al saludar: la historia continúa al día siguiente.
          const durmioBien =
            localStorage.getItem("ingles-leo-despedida-dormir") === "si" &&
            localStorage.getItem("ingles-leo-durmio-bien") !== "si";
          if (durmioBien) {
            localStorage.setItem("ingles-leo-durmio-bien", "si");
            desbloquear("manana");
      desbloquear("manana");
            // La mañana siguiente: diálogo normal, vocabulario
            // nuevo poco a poco y de forma natural.
            decir("Did you sleep well?", "¿Has dormido bien?", () => {
              const preguntas = document.getElementById("preguntas");
              preguntas.innerHTML = "";
              for (const frase of ["Yes, I slept very well!",
                                   "No, I didn't sleep well."]) {
                const boton = document.createElement("button");
                boton.type = "button";
                boton.textContent = frase;
                boton.addEventListener("click", () => {
                  preguntas.hidden = true;
                  decir("I had a lovely dream!",
                    "¡He tenido un bonito sueño!", () => {
                      preguntas.innerHTML = "";
                      const cuentame = document.createElement("button");
                      cuentame.type = "button";
                      cuentame.textContent = "Really? Tell me!";
                      cuentame.addEventListener("click", () => {
                        preguntas.hidden = true;
                        decir("I was flying with the stars!",
                          "¡Estaba volando con las estrellas!", () => {
                            decir("I'm so happy to see you!",
                              "¡Me alegro mucho de verte!", () => {
                                decir("How are you today?",
                                  "¿Cómo estás hoy?", () => {
                                    animos.hidden = false;
                                    ayuda.textContent =
                                      "Elige cómo estás, dilo en voz alta y toca tu frase.";
                                  });
                              });
                          });
                      });
                      preguntas.appendChild(cuentame);
                      preguntas.hidden = false;
                    });
                });
                preguntas.appendChild(boton);
              }
              preguntas.hidden = false;
            });
            return;
          }
          decir("How are you today?", "¿Cómo estás hoy?", () => {
            animos.hidden = false;
            ayuda.textContent =
              "Elige cómo estás, dilo en voz alta y toca tu frase.";
          });
        });
      }
    );
  }, { once: true });

  // Leo reacciona según cómo estés, sin castigo: si estás
  // cansado, hoy se juega despacio.
  const reacciones = {
    happy: {
      enIngles: "Great! I'm happy too! I love playing with you! Let's play!",
      enEspanol: "¡Genial! ¡Yo también estoy contento! ¡Me encanta jugar contigo! ¡Vamos a jugar!",
    },
    fine: {
      enIngles: "Good! I love playing with you! Let's play!",
      enEspanol: "¡Bien! ¡Me encanta jugar contigo! ¡Vamos a jugar!",
    },
    tired: {
      enIngles: "Oh no. Let's play slowly today. I love playing with you!",
      enEspanol: "Oh, no. Hoy jugamos despacio. ¡Me encanta jugar contigo!",
    },
  };
  animos.querySelectorAll("button").forEach((boton) => {
    boton.addEventListener("click", () => {
      animos.hidden = true;
      const reaccion = reacciones[boton.dataset.animo];
      decir(reaccion.enIngles, reaccion.enEspanol,
        () => {
          panel.hidden = true;
          // La bienvenida lleva al cajón de juguetes, no a la
          // estantería: eso se descubre después de jugar.
          desbloquear("habitacion");
          desbloquear("cajon");
          desbloquear("formas");
          ensenarMueble("toy-box");
          mostrarAccion("toy-box");
          decir("Let's open my toy box!",
            "¡Vamos a abrir mi cajón de juguetes!");
        });
    });
  });
}

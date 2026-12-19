// ============================================================
// despedida.js — Cuando te vas de casa de Leo.
// Al tocar Say goodbye!, Leo se despide con una frase
// distinta cada vez: unas cortas y otras más largas, como
// en una conversación de verdad. Así entran viviéndolas
// palabras como soon, tomorrow, again o take care.
// ============================================================

import { decir } from "./frases.js";

// Los días de la semana en inglés, empezando en domingo
// porque así los cuenta el aparato.
const DIAS = ["Sunday", "Monday", "Tuesday", "Wednesday",
  "Thursday", "Friday", "Saturday"];
const DIAS_ES = ["domingo", "lunes", "martes", "miércoles",
  "jueves", "viernes", "sábado"];

// Qué hace: elige una despedida al azar, distinta cada vez.
//   Una de ellas dice el día de mañana de verdad, para que
//   tomorrow entre viviendo el calendario.
// Recibe: tu nombre, si Leo lo sabe.
// Devuelve: la despedida en inglés y en español.
function elegirDespedida(nombre) {
  const manana = (new Date().getDay() + 1) % 7;
  const despedidas = [
    {
      enIngles: nombre ? `Goodbye, ${nombre}!` : "Goodbye!",
      enEspanol: nombre ? `¡Adiós, ${nombre}!` : "¡Adiós!",
    },
    {
      enIngles: "Bye! See you soon!",
      enEspanol: "¡Adiós! ¡Hasta pronto!",
    },
    {
      enIngles: "I had a great time! See you tomorrow!",
      enEspanol: "¡Me lo he pasado genial! ¡Hasta mañana!",
    },
    {
      enIngles: `Tomorrow is ${DIAS[manana]}. Let's play again tomorrow!`,
      enEspanol: `Mañana es ${DIAS_ES[manana]}. ¡Mañana jugamos otra vez!`,
    },
    {
      enIngles: "Have a nice day! Take care!",
      enEspanol: "¡Que tengas un buen día! ¡Cuídate!",
    },
    {
      enIngles: "I hope to see you soon. Goodbye!",
      enEspanol: "Espero verte pronto. ¡Adiós!",
    },
  ];
  return despedidas[Math.floor(Math.random() * despedidas.length)];
}

// Qué hace: pone la despedida en marcha. Al tocar el botón,
//   Leo se despide, tú le respondes en voz alta y la pantalla
//   queda en la despedida, con un botón para volver a entrar
//   sin recargar a mano.
// Recibe: nada. Devuelve: nada.
export function iniciarDespedida() {
  const boton = document.getElementById("boton-despedirse");
  const panel = document.getElementById("despedida");
  const botonVolver = document.getElementById("boton-volver");
  const ayuda = document.getElementById("ayuda");

  boton.addEventListener("click", () => {
    const nombre = localStorage.getItem("ingles-leo-nombre");
    const despedida = elegirDespedida(nombre);
    decir(despedida.enIngles, despedida.enEspanol, () => {
      document.getElementById("bienvenida").hidden = true;
      panel.hidden = false;
      ayuda.textContent =
        "Respóndele en voz alta: Goodbye, Leo! See you tomorrow!";
    });
  });

  botonVolver.addEventListener("click", () => {
    window.location.reload();
  });
}

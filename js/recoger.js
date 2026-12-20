// ============================================================
// recoger.js — Recoger la habitación.
// Leo está cansado de jugar con las figuras y quiere
// enseñarte su ropa, pero primero hay que recoger los
// juguetes después de jugar, como dice siempre mamá.
// Se recoge en las dos direcciones: Leo te pide guardar
// un juguete en el baúl y tú lo tocas; después tú se lo
// dices a Leo y él lo guarda. El vocabulario nuevo entra
// mientras se realiza la acción.
// ============================================================

import { crearRonda, nombreEnIngles, nombreEnEspanol } from "./juguetes.js";
import { ponerJuguetes, quitarJuguete, botonDe, juguetesEnElSuelo, moverSuelo } from "./suelo.js";
import { decir } from "./frases.js";
import { desbloquear } from "./progreso.js";

// Cuántos juguetes hay que recoger en el suelo.
const JUGUETES_A_RECOGER = 4;

// El estado de la recogida: qué juguete ha pedido Leo y
// si ya te toca a ti decirle a Leo cuál guardar.
const estado = {
  pedido: null,
  teTocaDecir: false,
};

// El hueco donde van tus frases cuando te toca decir.
const tusFrases = document.getElementById("preguntas");

// Qué hace: elige el artículo que toca en español, porque la
//   pelota es femenina y el cubo es masculino.
// Recibe: el juguete. Devuelve: "la" o "el".
function articulo(juguete) {
  return juguete.tipo === "ball" ? "la" : "el";
}

// Qué hace: enseña un botón con tu frase, para que la digas
//   en voz alta y la toques. Es tu turno de la conversación.
// Recibe: tu frase en inglés y qué hacer al tocarla.
// Devuelve: nada.
function ofrecerTuFrase(fraseEnIngles, alTocar) {
  tusFrases.innerHTML = "";
  const boton = document.createElement("button");
  boton.type = "button";
  boton.textContent = fraseEnIngles;
  boton.addEventListener("click", () => {
    tusFrases.hidden = true;
    alTocar();
  });
  tusFrases.appendChild(boton);
  tusFrases.hidden = false;
}

// Qué hace: el juguete vuela desde el suelo hasta el baúl
//   de la escena y desaparece dentro.
// Recibe: el juguete que se guarda y qué hacer al llegar.
// Devuelve: nada.
function volarAlBaul(juguete, alLlegar) {
  const boton = botonDe(juguete);
  const baul = document.querySelector(".mueble-toy-box");
  if (!boton || !baul) {
    quitarJuguete(juguete);
    alLlegar();
    return;
  }

  // Primero la escena se desplaza hasta el baúl, para verlo.
  const escena = document.getElementById("escena");
  escena.scrollTo({ left: escena.scrollWidth, behavior: "smooth" });

  const desde = boton.getBoundingClientRect();
  const clon = boton.cloneNode();
  clon.className = `${boton.className} juguete-volando`;
  clon.style.left = `${desde.left}px`;
  clon.style.top = `${desde.top}px`;
  clon.style.width = `${desde.width}px`;
  clon.style.height = `${desde.height}px`;
  document.body.appendChild(clon);
  quitarJuguete(juguete);

  // Al momento siguiente, el clon vuela hasta el baúl.
  requestAnimationFrame(() => {
    const hasta = baul.getBoundingClientRect();
    const x = hasta.left + hasta.width / 2 - desde.left - desde.width / 2;
    const y = hasta.top + hasta.height / 3 - desde.top - desde.height / 2;
    clon.style.transform = `translate(${x}px, ${y}px) scale(0.25)`;
    clon.style.opacity = "0.4";
  });

  setTimeout(() => {
    clon.remove();
    alLlegar();
  }, 800);
}

// Qué hace: Leo te pide guardar un juguete en el baúl.
// Recibe: nada. Devuelve: nada.
function pedirGuardar() {
  const quedan = juguetesEnElSuelo();
  estado.pedido = quedan[Math.floor(Math.random() * quedan.length)];
  decir(
    `Put the ${nombreEnIngles(estado.pedido)} in the toy box!`,
    `¡Mete ${articulo(estado.pedido)} ${nombreEnEspanol(estado.pedido)} en el baúl!`
  );
}

// Qué hace: responde cuando tocas un juguete del suelo.
//   Si es el que Leo pidió, vuela al baúl. Si no, Leo te
//   dice qué es eso y te repite lo que quiere guardar.
// Recibe: el juguete tocado. Devuelve: nada.
function tocarJuguete(juguete) {
  if (!estado.pedido || estado.teTocaDecir) {
    return;
  }
  if (juguete !== estado.pedido) {
    decir(
      `No, that is the ${nombreEnIngles(juguete)}. Put the ${nombreEnIngles(estado.pedido)} in the toy box!`,
      `No, eso es ${articulo(juguete)} ${nombreEnEspanol(juguete)}. ¡Mete ${articulo(estado.pedido)} ${nombreEnEspanol(estado.pedido)} en el baúl!`
    );
    return;
  }

  const guardado = estado.pedido;
  estado.pedido = null;
  volarAlBaul(guardado, () => {
    const quedan = juguetesEnElSuelo().length;
    if (quedan === 0) {
      terminarDeRecoger();
    } else if (quedan === JUGUETES_A_RECOGER / 2) {
      // A mitad de la recogida cambia el turno: ahora tú
      // le dices a Leo qué juguete guardar.
      estado.teTocaDecir = true;
      decir(
        "Well done! Now you tell me. What shall I put in the toy box?",
        "¡Muy bien! Ahora dímelo tú. ¿Qué meto en el baúl?",
        ofrecerTusFrases
      );
    } else {
      decir(
        `Well done! The ${nombreEnIngles(guardado)} is in the toy box.`,
        `¡Muy bien! ${articulo(guardado) === "la" ? "La" : "El"} ${nombreEnEspanol(guardado)} está en el baúl.`,
        () => setTimeout(pedirGuardar, 400)
      );
    }
  });
}

// Qué hace: enseña tus frases para decirle a Leo qué
//   juguete guardar, una por cada juguete que queda.
// Recibe: nada. Devuelve: nada.
function ofrecerTusFrases() {
  tusFrases.innerHTML = "";
  for (const juguete of juguetesEnElSuelo()) {
    const boton = document.createElement("button");
    boton.type = "button";
    boton.textContent = `Put the ${nombreEnIngles(juguete)} in the toy box!`;
    boton.addEventListener("click", () => decirleALeo(juguete));
    tusFrases.appendChild(boton);
  }
  tusFrases.hidden = false;
}

// Qué hace: tú le dices a Leo qué juguete guardar, en voz
//   alta, y Leo lo guarda volando al baúl.
// Recibe: el juguete que le has dicho. Devuelve: nada.
function decirleALeo(juguete) {
  tusFrases.hidden = true;
  decir(
    `Put the ${nombreEnIngles(juguete)} in the toy box!`,
    "Tu frase. Repítela en voz alta.",
    () => {
      volarAlBaul(juguete, () => {
        if (juguetesEnElSuelo().length === 0) {
          terminarDeRecoger();
        } else {
          decir(
            `OK! The ${nombreEnIngles(juguete)} is in the toy box. What else?`,
            `¡Vale! ${articulo(juguete) === "la" ? "La" : "El"} ${nombreEnEspanol(juguete)} está en el baúl. ¿Qué más?`,
            ofrecerTusFrases
          );
        }
      });
    }
  );
}

// Qué hace: el suelo ha quedado vacío. Leo se alegra y
//   anuncia la siguiente aventura: enseñarte su ropa.
// Recibe: nada. Devuelve: nada.
function terminarDeRecoger() {
  estado.pedido = null;
  estado.teTocaDecir = false;
  // La habitación limpia abre la siguiente aventura: Leo ya
  // puede enseñarte su ropa y aparece el botón del armario.
  desbloquear("armario");
  document.getElementById("juguetes").hidden = true;
  decir(
    "The room is clean! Thank you! Now I can show you my clothes!",
    "¡La habitación está limpia! ¡Gracias! ¡Ahora sí puedo enseñarte mi ropa!"
  );
}

// Qué hace: empieza la historia. Leo está cansado de las
//   figuras, quiere enseñarte su ropa, pero mamá siempre
//   dice que hay que recoger los juguetes después de jugar.
// Recibe: nada. Devuelve: nada.
export function empezarARecoger() {
  tusFrases.hidden = true;
  // Al recoger, los juguetes están en el suelo de la
  // habitación, abajo, para guardarlos en el baúl.
  moverSuelo(document.querySelector(".escena-zona"));
  decir(
    "I'm tired of playing with shapes. Shall we play something else?",
    "Estoy cansado de jugar con las figuras. ¿Jugamos a otra cosa?",
    () => {
      ofrecerTuFrase("Yes, let's play!", () => {
        decir(
          "Yes, let's play!",
          "Tu frase. Repítela en voz alta.",
          () => {
            decir(
              "I want to show you my clothes! But first... Mum always says: tidy up your toys after playing!",
              "¡Quiero enseñarte mi ropa! Pero primero... mamá siempre dice: ¡recoge tus juguetes después de jugar!",
              () => {
                estado.teTocaDecir = false;
                ponerJuguetes(crearRonda(JUGUETES_A_RECOGER), tocarJuguete);
                setTimeout(pedirGuardar, 400);
              }
            );
          }
        );
      });
    }
  );
}

// Qué hace: pone la recogida en marcha conectando su botón.
// Recibe: nada. Devuelve: nada.
export function iniciarRecoger() {
  // Sin botón: Tidy up! son palabras que dice Leo cuando se
  // cansa de jugar a las formas, y la historia arranca desde
  // su frase. Lo llama js/juego.js en ese momento.
}

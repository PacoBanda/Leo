// ============================================================
// plan.js — El plan de estudio.
// Tu botón What's next? te devuelve siempre a la siguiente
// lección que toca, según lo que ya has vivido con Leo.
// Aunque juegues libre por la habitación, el plan no se rompe.
// El plan crecerá con Leo: ventana, colegio, laberinto...
// ============================================================

import { decir } from "./frases.js";
import { estadoDe } from "./estado.js";
import { desbloqueado, desbloquear } from "./progreso.js";
import { ensenarMueble, mostrarAccion } from "./habitacion.js";
import { empezarARecoger } from "./recoger.js";

// Qué hace: mira lo vivido y decide la siguiente lección.
// Recibe: nada. Devuelve: el mueble, la frase de Leo y su
//   ayuda, o la acción de recoger cuando toca recoger.
function siguienteLeccion() {
  const vividoFormas = estadoDe("formas") === "hecha";
  const vividoArmario = estadoDe("armario") === "hecha";

  if (!vividoFormas) {
    return { mueble: "toy-box",
      frase: "Let's open my toy box!",
      ayuda: "¡Vamos a abrir mi cajón de juguetes!" };
  }
  if (!desbloqueado("armario")) {
    return { recoger: true };
  }
  if (!vividoArmario) {
    return { mueble: "wardrobe",
      frase: "Let's open my wardrobe!",
      ayuda: "¡Vamos a abrir mi armario!" };
  }
  const vividoVentana = estadoDe("ventana") === "hecha";
  if (!vividoVentana) {
    desbloquear("ventana");
    return { mueble: "window",
      frase: "Let's open the window!",
      ayuda: "¡Vamos a abrir la ventana y asomarnos!" };
  }
  const vividoNumeros = estadoDe("numeros") === "hecha";
  if (!vividoNumeros) {
    desbloquear("numeros");
    return { mueble: "numbers-poster",
      frase: "Look at my numbers poster! Let's count!",
      ayuda: "¡Mira mi póster de números! ¡Vamos a contar!" };
  }
  const vividoLetras = estadoDe("letras") === "hecha";
  if (!vividoLetras) {
    desbloquear("letras");
    return { mueble: "letters-poster",
      frase: "Look at my letters poster!",
      ayuda: "¡Mira mi póster de letras!" };
  }
  const vividoDormir = estadoDe("dormir") === "hecha";
  if (!vividoDormir) {
    desbloquear("dormir");
    return { mueble: "bed",
      frase: "It's very late. This is my bed!",
      ayuda: "Es muy tarde. ¡Esta es mi cama!" };
  }
  const vividoMesa = estadoDe("mesa") === "hecha";
  if (!vividoMesa) {
    desbloquear("mesa");
    return { mueble: "table",
      frase: "Look at my table!",
      ayuda: "¡Mira mi mesa!" };
  }
  const vividoPared = estadoDe("reloj") === "hecha";
  if (!vividoPared) {
    desbloquear("reloj");
    return { mueble: "clock",
      frase: "Look at my clock! It's on the wall.",
      ayuda: "¡Mira mi reloj! Está en la pared." };
  }
  const vividoFamilia = estadoDe("familia") === "hecha";
  if (!vividoFamilia) {
    desbloquear("familia");
    return { mueble: "clock",
      frase: "This is my family photo. It's on the wall!",
      ayuda: "Esta es mi foto de familia. ¡Está en la pared!" };
  }
  // Dormir enlazado como una noche de verdad: cama, pijama
  // en el armario y despedida hasta mañana.
  const pijamaPuesto =
    localStorage.getItem("ingles-leo-pijama-puesto") === "si" ||
    localStorage.getItem("ingles-leo-despedida-dormir") === "si";
  if (!pijamaPuesto) {
    return { mueble: "wardrobe",
      frase: "In my wardrobe I have my pyjamas!",
      ayuda: "¡En mi armario tengo mi pijama! Ponme el pijama." };
  }
  const despedidaDormir =
    localStorage.getItem("ingles-leo-despedida-dormir") === "si";
  if (!despedidaDormir) {
    return { mueble: "bed", despedida: true,
      frase: "Sleep well! See you tomorrow!",
      ayuda: "¡Que duermas bien! ¡Hasta mañana!" };
  }
  // Completadas todas las misiones, What's next? apunta a
  // lo último hecho, para repasarlo, no siempre al diccionario.
  try {
    const ultima = JSON.parse(
      localStorage.getItem("ingles-leo-ultima-leccion") || "null");
    if (ultima && !ultima.frase.includes("pyjamas")) return ultima;
  } catch { /* sin última guardada, al diccionario */ }
  return { mueble: "bookshelf",
    frase: "My dictionary is on the bookshelf. Open it!",
    ayuda: "Mi diccionario está en la estantería. ¡Ábrela!" };
}

// Qué hace: pone el botón del plan en marcha. Al tocarlo,
//   dices What's next? y Leo te lleva a la siguiente lección.
// Recibe: nada. Devuelve: nada.
export function iniciarPlan() {
  document.getElementById("boton-plan").addEventListener("click", () => {
    // Tras las buenas noches, What's next? amanece: diálogo
    // de la mañana y después la lección siguiente.
    if (localStorage.getItem("ingles-leo-despedida-dormir") === "si" &&
        localStorage.getItem("ingles-leo-durmio-bien") !== "si") {
      localStorage.setItem("ingles-leo-durmio-bien", "si");
      desbloquear("manana");
      document.body.classList.remove("noche");
      // Al amanecer ya no lleva el pijama puesto.
      document.getElementById("ropa-puesta").innerHTML = "";
      decir("Good morning! Did you sleep well?",
        "¡Buenos días! ¿Has dormido bien?", () => {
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
                            document.getElementById("boton-plan").click();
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
    const leccion = siguienteLeccion();
    if (localStorage.getItem("ingles-leo-despedida-dormir") === "si") {
      document.body.classList.remove("noche");
    }
    if (leccion.recoger) {
      empezarARecoger();
      return;
    }
    if (leccion.mueble === "bed" &&
        leccion.frase.startsWith("It's very late")) {
      // La noche empieza mirando por la ventana, negra con
      // estrellas y la luna, y después Lea enseña su cama.
      document.body.classList.add("noche");
      ensenarMueble("window");
      decir("Look out of the window! It's night. I can see the moon and the stars!",
        "¡Mira por la ventana! Es de noche. ¡Veo la luna y las estrellas!",
        () => {
          ensenarMueble("bed");
          mostrarAccion("bed");
          decir(leccion.frase, leccion.ayuda);
        });
      return;
    }
    if (leccion.frase && leccion.frase.includes("pyjamas")) {
      document.body.classList.add("noche");
      // Cada noche empieza de nuevo: el pijama aún no está
      // puesto, así el armario lo pide a él y no ropa al azar.
      localStorage.removeItem("ingles-leo-pijama-puesto");
      localStorage.removeItem("ingles-leo-despedida-dormir");
    }
    if (leccion.mueble && !leccion.frase.includes("pyjamas")) {
      localStorage.setItem("ingles-leo-ultima-leccion",
        JSON.stringify({ mueble: leccion.mueble,
          frase: leccion.frase, ayuda: leccion.ayuda }));
    }
    ensenarMueble(leccion.mueble);
    mostrarAccion(leccion.mueble);
    decir(leccion.frase, leccion.ayuda, () => {
      if (!leccion.despedida) return;
      const preguntas = document.getElementById("preguntas");
      preguntas.innerHTML = "";
      const boton = document.createElement("button");
      boton.type = "button";
      boton.textContent = "Good night! Sleep well!";
      boton.addEventListener("click", () => {
        preguntas.hidden = true;
        localStorage.setItem("ingles-leo-despedida-dormir", "si");
              localStorage.removeItem("ingles-leo-durmio-bien");
        document.getElementById("armario").hidden = true;
        decir("Good night!", "¡Buenas noches!");
      });
      preguntas.appendChild(boton);
      preguntas.hidden = false;
    });
  });
}

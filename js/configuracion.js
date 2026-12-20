// ============================================================
// configuracion.js — El panel de configuración.
// Abajo en el lateral izquierdo hay un engranaje. Al tocarlo
// se abre un panel pequeño con un deslizador para ajustar
// la velocidad de la voz de Leo. Al soltarlo, Leo dice una
// frase de prueba a la velocidad nueva, para oír el cambio.
// ============================================================

import { hablar, obtenerVelocidad, ponerVelocidad } from "./voz.js";
import { desbloqueado, fijarDesbloqueo } from "./progreso.js";
import { genero, nombre, ponerGenero, ponerNombre } from "./personaje.js";
import { andamios, fijarAndamio } from "./andamios.js";

// Qué hace: enseña la velocidad como se lee en el panel,
//   por ejemplo 0,75×.
// Recibe: la velocidad. Devuelve: el texto para enseñar.
function textoVelocidad(velocidad) {
  return `${velocidad.toFixed(2).replace(".", ",")}×`;
}

// Qué hace: pone la configuración en marcha: el engranaje
//   abre y cierra el panel, y el deslizador cambia la
//   velocidad de Leo y la guarda en el aparato.
// Recibe: nada. Devuelve: nada.
export function iniciarConfiguracion() {
  const boton = document.getElementById("boton-configuracion");
  const panel = document.getElementById("panel-configuracion");
  const deslizador = document.getElementById("velocidad-voz");
  const valor = document.getElementById("valor-velocidad");

  deslizador.value = String(obtenerVelocidad());
  valor.textContent = textoVelocidad(obtenerVelocidad());

  // El panel Aprendido: cada casilla dice si Leo ya te ha
  // enseñado esa cosa, y marcarla o desmarcarla a mano lo
  // cambia al momento, para probar sin empezar de cero.
  const casillas = panel.querySelectorAll("[data-aprendido]");
  function refrescarAprendido() {
    casillas.forEach((casilla) => {
      casilla.checked = desbloqueado(casilla.dataset.aprendido);
    });
  }
  casillas.forEach((casilla) => {
    casilla.addEventListener("change", () => {
      fijarDesbloqueo(casilla.dataset.aprendido, casilla.checked);
    });
  });

  // Los andamios: ver el texto, ver la traducción y resaltar
  // la palabra nueva. Se guardan al momento.
  panel.querySelectorAll("[data-andamio]").forEach((casilla) => {
    casilla.checked = andamios()[casilla.dataset.andamio];
    casilla.addEventListener("change", () => {
      fijarAndamio(casilla.dataset.andamio, casilla.checked);
    });
  });

  // El personaje: niño o niña y su nombre. Al cambiarlo, la
  // página se recarga para que todo nazca ya con él.
  const radios = panel.querySelectorAll('input[name="personaje"]');
  const campoNombre = document.getElementById("nombre-personaje");
  radios.forEach((radio) => {
    radio.checked = radio.value === genero();
    radio.addEventListener("change", () => {
      ponerGenero(radio.value);
      location.reload();
    });
  });
  campoNombre.value = nombre();
  campoNombre.addEventListener("change", () => {
    ponerNombre(campoNombre.value);
    location.reload();
  });

  boton.addEventListener("click", () => {
    panel.hidden = !panel.hidden;
    if (!panel.hidden) refrescarAprendido();
  });

  // Mientras mueves el deslizador, solo cambia el número.
  deslizador.addEventListener("input", () => {
    valor.textContent = textoVelocidad(Number(deslizador.value));
  });

  // Al soltarlo, la velocidad queda guardada y Leo la prueba.
  deslizador.addEventListener("change", () => {
    ponerVelocidad(Number(deslizador.value));
    hablar("Hello! I am Leo. Let's play!");
  });
}

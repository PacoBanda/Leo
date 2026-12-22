// ============================================================
// main.js — El arranque de la app.
// Es el único archivo que llama index.html, y su trabajo es
// juntar las piezas: dibujar a Leo, saludar, poner la
// habitación y poner el juego en marcha.
// ============================================================

import { dibujarLeo } from "./leo.js";
import { iniciarBienvenida } from "./bienvenida.js";
import { iniciarHabitacion } from "./habitacion.js";
import { iniciarJuego } from "./juego.js";
import { iniciarRecoger } from "./recoger.js";
import { iniciarConfiguracion } from "./configuracion.js";
import { iniciarDespedida } from "./despedida.js";
import { iniciarArmario } from "./armario.js";
import { aplicarDesbloqueos } from "./progreso.js";
import { genero, aplicarNombre } from "./personaje.js";
import { iniciarDiccionario } from "./diccionario.js";
import { iniciarPlan } from "./plan.js";
import { iniciarVentana } from "./ventana.js";
import { iniciarNumeros } from "./numeros.js";
import { iniciarLetras } from "./letras.js";
import { iniciarEscucha } from "./escucha.js";
import { iniciarDormir } from "./dormir.js";
import { iniciarReloj } from "./reloj.js";
import { iniciarMesa } from "./mesa.js";
import { iniciarLibroProgreso } from "./progreso-libro.js";
import { iniciarFamilia } from "./familia.js";
import { iniciarPared } from "./pared.js";

// Leo aparece en su hueco, junto a la conversación.
dibujarLeo(document.getElementById("leo"), genero());
aplicarNombre();

// Solo se ven los botones de lo que Leo ya te ha enseñado.
aplicarDesbloqueos();

// Leo da la bienvenida: se presenta la primera vez y saluda
// según la hora las siguientes.
iniciarBienvenida();

// La habitación queda puesta: muebles en la escena ancha,
// para tocarlos y buscarlos recorriéndola de lado a lado.
iniciarHabitacion();

// Y el juego queda listo: juguetes en el suelo y botones conectados.
iniciarJuego();

// Y la recogida también: Leo se cansa de las figuras y
// hay que guardar los juguetes en el baúl, como dice mamá.
iniciarRecoger();

// Y el engranaje de configuración, para ajustar la
// velocidad de la voz de Leo a tu ritmo.
iniciarConfiguracion();

// Y la despedida, para irte de casa de Leo como en una
// conversación de verdad, con un adiós distinto cada vez.
iniciarDespedida();

// Y el armario, para que Leo te enseñe su ropa y su cuerpo.
iniciarArmario();

// Y el diccionario, con las palabras ya vividas.
iniciarDiccionario();

// Y el plan de estudio, para no perder el hilo.
iniciarPlan();

// Y la ventana, para asomarse al tiempo que hace.
iniciarVentana();

// Y el póster de números de la pared.
iniciarNumeros();

// Y el póster de letras, después de los números.
iniciarLetras();

// Y Leo escucha de verdad, de prueba.
iniciarEscucha();

// Y la hora de dormir.
iniciarDormir();

// Y el reloj de la pared, para estudiar las horas.
iniciarReloj();

// Y la mesa, con la libreta, el lápiz, los colores y la mochila.
iniciarMesa();

// Y el libro de Progreso en la estantería.
iniciarLibroProgreso();

// Y la pared explicada.
iniciarPared();

// Y la foto de familia.
iniciarFamilia();

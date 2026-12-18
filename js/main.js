// ============================================================
// main.js — El arranque de la app.
// Es el único archivo que llama index.html, y su trabajo es
// juntar las piezas: dibujar a Leo, saludar y poner el juego
// en marcha.
// ============================================================

import { dibujarLeo } from "./leo.js";
import { iniciarBienvenida } from "./bienvenida.js";
import { iniciarJuego } from "./juego.js";

// Leo aparece en su hueco de la habitación.
dibujarLeo(document.getElementById("leo"));

// Leo da la bienvenida: se presenta la primera vez y saluda
// según la hora las siguientes.
iniciarBienvenida();

// Y el juego queda listo: juguetes en el suelo y botones conectados.
iniciarJuego();

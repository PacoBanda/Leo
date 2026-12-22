// ============================================================
// ventana.js — Asomarse a la ventana.
// Como el cajón, el armario y la estantería: la ventana se
// abre donde está la ventana, dividida en secciones, una por
// cada tiempo, con su símbolo y su nombre. Tocas una, fuera
// se pone ese tiempo, Leo lo dice y la historia sigue con la
// ropa que toca ponerse.
// ============================================================

import { decir } from "./frases.js";
import { ponerEstado } from "./estado.js";
import { ensenarMueble } from "./habitacion.js";

// Cada tiempo: su nombre, su símbolo, lo que dice Leo y la
// ropa que toca, de la que ya sabes del armario.
const TIEMPOS = [
  // El tiempo que hace
  { id: "sunny", pregunta: "Do you like the sun?", ayudaPregunta: "¿Te gusta el sol?",
    cosa: "the sun", reaccionSi: "Me too! I love playing outside!", ayudaSi: "¡A mí también! ¡Me encanta jugar fuera!",
    reaccionNo: "Oh! Let's stay in the shade.", ayudaNo: "¡Oh! Quedémonos a la sombra.", nombre: "Sunny", frase: "It's sunny!",
    ayuda: "¡Hace sol!", ropa: "Put on your T-shirt if you go out!",
    ayudaRopa: "¡Ponte la camiseta si sales a la calle!", simbolo: `
    <circle cx="50" cy="50" r="22" fill="#f4c542"/>
    <g stroke="#f4c542" stroke-width="7" stroke-linecap="round">
      <line x1="50" y1="8" x2="50" y2="20"/><line x1="50" y1="80" x2="50" y2="92"/>
      <line x1="8" y1="50" x2="20" y2="50"/><line x1="80" y1="50" x2="92" y2="50"/>
      <line x1="20" y1="20" x2="28" y2="28"/><line x1="72" y1="72" x2="80" y2="80"/>
      <line x1="80" y1="20" x2="72" y2="28"/><line x1="28" y1="72" x2="20" y2="80"/>
    </g>` },
  { id: "rainy", pregunta: "Do you like the rain?", ayudaPregunta: "¿Te gusta la lluvia?",
    cosa: "the rain", reaccionSi: "Me too! I love jumping in puddles!", ayudaSi: "¡A mí también! ¡Me encanta saltar en los charcos!",
    reaccionNo: "Me neither. Let's stay inside!", ayudaNo: "A mí tampoco. ¡Quedémonos dentro!", nombre: "Rainy", frase: "It's raining!",
    ayuda: "¡Está lloviendo!", ropa: "Put on your wellington boots if you go out!",
    ayudaRopa: "¡Ponte las botas de agua si sales a la calle!", simbolo: `
    <ellipse cx="50" cy="38" rx="30" ry="20" fill="#aebfd0"/>
    <g stroke="#4a90d9" stroke-width="6" stroke-linecap="round">
      <line x1="32" y1="66" x2="26" y2="84"/><line x1="52" y1="66" x2="46" y2="84"/>
      <line x1="72" y1="66" x2="66" y2="84"/>
    </g>` },
  { id: "cloudy", pregunta: "Do you like cloudy days?", ayudaPregunta: "¿Te gustan los días nublados?",
    cosa: "cloudy days", reaccionSi: "Me too! Look at the clouds!", ayudaSi: "¡A mí también! ¡Mira las nubes!",
    reaccionNo: "Me neither. I want the sun!", ayudaNo: "A mí tampoco. ¡Quiero el sol!", nombre: "Cloudy", frase: "It's cloudy!",
    ayuda: "¡Está nublado!", ropa: "Put on your jumper if you go out!",
    ayudaRopa: "¡Ponte el jersey si sales a la calle!", simbolo: `
    <ellipse cx="42" cy="55" rx="28" ry="20" fill="#c9d4de"/>
    <ellipse cx="64" cy="45" rx="24" ry="18" fill="#dde6ee"/>` },
  { id: "snowy", pregunta: "Do you like the snow?", ayudaPregunta: "¿Te gusta la nieve?",
    cosa: "the snow", reaccionSi: "Me too! Let's make a snowman!", ayudaSi: "¡A mí también! ¡Hagamos un muñeco de nieve!",
    reaccionNo: "Me neither. It is very cold!", ayudaNo: "A mí tampoco. ¡Hace mucho frío!", nombre: "Snowy", frase: "It's snowing!",
    ayuda: "¡Está nevando!", ropa: "Put on your coat and your hat if you go out!",
    ayudaRopa: "¡Ponte el abrigo y el gorro si sales a la calle!", simbolo: `
    <ellipse cx="50" cy="34" rx="30" ry="19" fill="#c9d4de"/>
    <g fill="#ffffff" stroke="#aebfd0" stroke-width="2">
      <circle cx="30" cy="70" r="7"/><circle cx="52" cy="80" r="7"/>
      <circle cx="72" cy="68" r="7"/>
    </g>` },
  { id: "windy", pregunta: "Do you like the wind?", ayudaPregunta: "¿Te gusta el viento?",
    cosa: "the wind", reaccionSi: "Me too! Let's fly a kite!", ayudaSi: "¡A mí también! ¡Volemos una cometa!",
    reaccionNo: "Me neither. Hold on to your hat!", ayudaNo: "A mí tampoco. ¡Agárrate el gorro!", nombre: "Windy", frase: "It's windy!",
    ayuda: "¡Hace viento!", ropa: "Put on your coat if you go out!",
    ayudaRopa: "¡Ponte el abrigo si sales a la calle!", simbolo: `
    <g stroke="#7fb3d5" stroke-width="7" stroke-linecap="round" fill="none">
      <path d="M12 36 H62 a12 12 0 1 0 -12 -12"/>
      <path d="M8 56 H76 a12 12 0 1 1 -12 12"/>
      <path d="M18 76 H52"/>
    </g>` },  // La temperatura
  { id: "hot", grupo: "Temperature · Temperatura",
    pregunta: "Do you like hot days?", ayudaPregunta: "¿Te gustan los días de calor?",
    cosa: "hot days", reaccionSi: "Me too! Let's eat an ice cream!",
    ayudaSi: "¡A mí también! ¡Comamos un helado!",
    reaccionNo: "Me neither. I want some water!",
    ayudaNo: "A mí tampoco. ¡Quiero agua!",
    nombre: "Hot", frase: "It's hot!", ayuda: "¡Hace calor!",
    ropa: "Put on your T-shirt if you go out!",
    ayudaRopa: "¡Ponte la camiseta si sales a la calle!", simbolo: `
    <circle cx="50" cy="50" r="24" fill="#e67e22"/>
    <circle cx="50" cy="50" r="15" fill="#f39c12"/>` },
  { id: "cold", grupo: "Temperature · Temperatura",
    pregunta: "Do you like cold days?", ayudaPregunta: "¿Te gustan los días de frío?",
    cosa: "cold days", reaccionSi: "Me too! Hot chocolate, please!",
    ayudaSi: "¡A mí también! ¡Chocolate caliente, por favor!",
    reaccionNo: "Me neither. My hands are cold!",
    ayudaNo: "A mí tampoco. ¡Tengo las manos frías!",
    nombre: "Cold", frase: "It's cold!", ayuda: "¡Hace frío!",
    ropa: "Put on your coat and your gloves if you go out!",
    ayudaRopa: "¡Ponte el abrigo y los guantes si sales a la calle!", simbolo: `
    <g stroke="#5dade2" stroke-width="7" stroke-linecap="round">
      <line x1="50" y1="10" x2="50" y2="90"/><line x1="15" y1="30" x2="85" y2="70"/>
      <line x1="85" y1="30" x2="15" y2="70"/>
    </g>` },
  { id: "warm", grupo: "Temperature · Temperatura",
    pregunta: "Do you like warm days?", ayudaPregunta: "¿Te gustan los días templados?",
    cosa: "warm days", reaccionSi: "Me too! What a lovely day!",
    ayudaSi: "¡A mí también! ¡Qué día tan bonito!",
    reaccionNo: "Oh! I love warm days.",
    ayudaNo: "¡Oh! A mí me encantan los días templados.",
    nombre: "Warm", frase: "It's warm.", ayuda: "Hace templado.",
    ropa: "Put on your jumper if you go out!",
    ayudaRopa: "¡Ponte el jersey si sales a la calle!", simbolo: `
    <circle cx="38" cy="42" r="18" fill="#f4c542"/>
    <ellipse cx="62" cy="62" rx="26" ry="17" fill="#c9d4de"/>` },
  // Las estaciones
  { id: "spring", grupo: "Seasons · Estaciones",
    pregunta: "Do you like spring?", ayudaPregunta: "¿Te gusta la primavera?",
    cosa: "spring", reaccionSi: "Me too! Look at the flowers!",
    ayudaSi: "¡A mí también! ¡Mira las flores!",
    reaccionNo: "Oh! I love the flowers.",
    ayudaNo: "¡Oh! A mí me encantan las flores.",
    nombre: "Spring", frase: "In spring, it rains and the flowers grow.",
    ayuda: "En primavera llueve y crecen las flores.",
    ropa: "Put on your jumper if you go out!",
    ayudaRopa: "¡Ponte el jersey si sales a la calle!", simbolo: `
    <circle cx="50" cy="38" r="13" fill="#f194c8"/>
    <circle cx="34" cy="50" r="13" fill="#f194c8"/>
    <circle cx="66" cy="50" r="13" fill="#f194c8"/>
    <circle cx="50" cy="50" r="10" fill="#f4c542"/>
    <line x1="50" y1="62" x2="50" y2="92" stroke="#27ae60" stroke-width="7" stroke-linecap="round"/>` },
  { id: "summer", grupo: "Seasons · Estaciones",
    pregunta: "Do you like summer?", ayudaPregunta: "¿Te gusta el verano?",
    cosa: "summer", reaccionSi: "Me too! Let's go to the beach!",
    ayudaSi: "¡A mí también! ¡Vamos a la playa!",
    reaccionNo: "Me neither. It is very hot!",
    ayudaNo: "A mí tampoco. ¡Hace mucho calor!",
    nombre: "Summer", frase: "In summer, it's sunny and hot.",
    ayuda: "En verano hace sol y calor.",
    ropa: "Put on your T-shirt if you go out!",
    ayudaRopa: "¡Ponte la camiseta si sales a la calle!", simbolo: `
    <circle cx="50" cy="42" r="20" fill="#f4c542"/>
    <path d="M8 82 Q26 68 44 82 T80 82 T116 82" stroke="#4a90d9" stroke-width="7" fill="none" stroke-linecap="round"/>` },
  { id: "autumn", grupo: "Seasons · Estaciones",
    pregunta: "Do you like autumn?", ayudaPregunta: "¿Te gusta el otoño?",
    cosa: "autumn", reaccionSi: "Me too! Look at the leaves!",
    ayudaSi: "¡A mí también! ¡Mira las hojas!",
    reaccionNo: "Oh! I love the colours.",
    ayudaNo: "¡Oh! A mí me encantan los colores.",
    nombre: "Autumn", frase: "In autumn, the leaves fall.",
    ayuda: "En otoño caen las hojas.",
    ropa: "Put on your jumper if you go out!",
    ayudaRopa: "¡Ponte el jersey si sales a la calle!", simbolo: `
    <path d="M50 12 C78 30 82 62 50 88 C18 62 22 30 50 12Z" fill="#e67e22"/>
    <line x1="50" y1="24" x2="50" y2="88" stroke="#b9770e" stroke-width="5" stroke-linecap="round"/>` },
  { id: "winter", grupo: "Seasons · Estaciones",
    pregunta: "Do you like winter?", ayudaPregunta: "¿Te gusta el invierno?",
    cosa: "winter", reaccionSi: "Me too! Let's play in the snow!",
    ayudaSi: "¡A mí también! ¡Juguemos en la nieve!",
    reaccionNo: "Me neither. It is very cold!",
    ayudaNo: "A mí tampoco. ¡Hace mucho frío!",
    nombre: "Winter", frase: "In winter, it's cold and it snows.",
    ayuda: "En invierno hace frío y nieva.",
    ropa: "Put on your coat and your hat if you go out!",
    ayudaRopa: "¡Ponte el abrigo y el gorro si sales a la calle!", simbolo: `
    <path d="M14 78 L42 30 L58 56 L70 38 L90 78Z" fill="#aed6f1"/>
    <circle cx="78" cy="24" r="5" fill="#ffffff" stroke="#aebfd0"/>` },
];

// Qué hace: pone la ventana en marcha: sus secciones con
//   símbolo y nombre, y al tocar una, ese tiempo fuera.
// Recibe: nada. Devuelve: nada.
export function iniciarVentana() {
  const panel = document.getElementById("ventana");
  const interior = document.getElementById("ventana-interior");

  // Primero las categorías, como los juegos del cajón:
  // tiempo, temperatura y estaciones. Dentro de cada una,
  // sus secciones con símbolo y nombre.
  const categorias = [
    ["Weather · El tiempo", "Weather"],
    ["Temperature · Temperatura", "Temperature"],
    ["Seasons · Estaciones", "Seasons"],
  ];

  function pintarCategorias() {
    interior.innerHTML = "";
    for (const [grupo, nombre] of categorias) {
      const tarjeta = document.createElement("button");
      tarjeta.type = "button";
      tarjeta.className = "juego-cajon";
      tarjeta.textContent = nombre;
      tarjeta.addEventListener("click", () => pintarSecciones(grupo));
      interior.appendChild(tarjeta);
    }
  }

  function pintarSecciones(grupo) {
    interior.innerHTML = "";
    const volver = document.createElement("button");
    volver.type = "button";
    volver.className = "juego-cajon";
    volver.textContent = "Back · Volver";
    volver.addEventListener("click", pintarCategorias);
    interior.appendChild(volver);

    for (const tiempo of TIEMPOS) {
      if ((tiempo.grupo || "Weather · El tiempo") !== grupo) continue;
      const seccion = document.createElement("button");
      seccion.type = "button";
      seccion.className = "seccion-tiempo";
      seccion.innerHTML =
        `<svg viewBox="0 0 100 100" aria-hidden="true">${tiempo.simbolo}</svg>` +
        `<span>${tiempo.nombre}</span>`;
      seccion.addEventListener("click", () => {
        panel.dataset.tiempo = tiempo.id;
        localStorage.setItem("ingles-leo-vivido-ventana", "si");
      ponerEstado("ventana", "hecha");
        // Conversación, no frases sueltas: Leo dice el tiempo,
        // te pregunta si te gusta, tú respondes en Yo digo,
        // Leo reacciona y cierra con la ropa que toca.
        decir(tiempo.frase, tiempo.ayuda, () => {
          decir(tiempo.pregunta, tiempo.ayudaPregunta);
          const preguntas = document.getElementById("preguntas");
          preguntas.innerHTML = "";
          const respuestas = [
            [`Yes, I like ${tiempo.cosa}!`, tiempo.reaccionSi, tiempo.ayudaSi],
            [`No, I don't like ${tiempo.cosa}.`, tiempo.reaccionNo, tiempo.ayudaNo],
          ];
          for (const [respuesta, reaccion, ayudaReaccion] of respuestas) {
            const boton = document.createElement("button");
            boton.type = "button";
            boton.textContent = respuesta;
            boton.addEventListener("click", () => {
              preguntas.hidden = true;
              decir(reaccion, ayudaReaccion, () =>
                decir(tiempo.ropa, tiempo.ayudaRopa));
            });
            preguntas.appendChild(boton);
          }
          preguntas.hidden = false;
        });
      });
      interior.appendChild(seccion);
    }
  }

  pintarCategorias();

  document.getElementById("boton-ventana").addEventListener("click", () => {
    document.getElementById("escena-interior").appendChild(panel);
    document.getElementById("boton-ventana").hidden = true;
    pintarCategorias();
    panel.hidden = false;
    ensenarMueble("window");
    decir("What's the weather like?",
      "¿Qué tiempo hace? Elige una categoría y dilo en voz alta.");
  });
  document.getElementById("boton-cerrar-ventana")
    .addEventListener("click", () => { panel.hidden = true; });
}

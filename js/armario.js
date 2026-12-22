// ============================================================
// armario.js — El armario de Leo y su cuerpo.
// Leo te enseña su ropa: cada prenda entra con su color, su
// parte del cuerpo y su para qué. El gorro para la cabeza
// caliente, las botas de agua para los pies secos, los
// guantes para las manos. Leo mismo es tocable por partes,
// sin escenario nuevo: su cuerpo crece sobre su dibujo.
// ============================================================

import { decir } from "./frases.js";
import { ponerEstado } from "./estado.js";
import { ensenarMueble } from "./habitacion.js";
import { genero } from "./personaje.js";

// Las prendas del armario, cada una con su color ya conocido,
// su parte del cuerpo y su para qué.
const PRENDAS = [
  { id: "hat", nombre: "green hat", nombreEs: "gorro verde", color: "#2ecc71",
    parte: "head", parteEs: "cabeza", plural: false,
    presentacion: "This is my green hat. It keeps my head warm!",
    presentacionEs: "Este es mi gorro verde. ¡Me mantiene la cabeza caliente!",
    orden: "Put the hat on your head!", ordenEs: "¡Ponte el gorro en la cabeza!",
    gracias: "Thank you! My head is warm!", graciasEs: "¡Gracias! ¡Tengo la cabeza caliente!" },
  { id: "gloves", nombre: "purple gloves", nombreEs: "guantes morados", color: "#9b59b6",
    parte: "hands", parteEs: "manos", plural: true,
    presentacion: "These are my purple gloves. They keep my hands warm!",
    presentacionEs: "Estos son mis guantes morados. ¡Me mantienen las manos calientes!",
    orden: "Put the gloves on your hands!", ordenEs: "¡Ponte los guantes en las manos!",
    gracias: "Thank you! My hands are warm!", graciasEs: "¡Gracias! ¡Tengo las manos calientes!" },
  { id: "t-shirt", nombre: "blue T-shirt", nombreEs: "camiseta azul", color: "#3498db",
    parte: "tummy", parteEs: "barriga", plural: false,
    presentacion: "This is my blue T-shirt. I wear it in summer.",
    presentacionEs: "Esta es mi camiseta azul. Me la pongo en verano.",
    orden: "Put the T-shirt on!", ordenEs: "¡Ponte la camiseta!",
    gracias: "Thank you! I love summer!", graciasEs: "¡Gracias! ¡Me encanta el verano!" },
  { id: "jumper", nombre: "orange jumper", nombreEs: "jersey naranja", color: "#e67e22",
    parte: "tummy", parteEs: "barriga", plural: false,
    presentacion: "This is my orange jumper. It keeps my tummy warm!",
    presentacionEs: "Este es mi jersey naranja. ¡Me mantiene la barriga caliente!",
    orden: "Put the jumper on!", ordenEs: "¡Ponte el jersey!",
    gracias: "Thank you! My tummy is warm!", graciasEs: "¡Gracias! ¡Tengo la barriga caliente!" },
  { id: "coat", nombre: "red coat", nombreEs: "chaqueta roja", color: "#e74c3c",
    parte: "tummy", parteEs: "barriga", plural: false,
    presentacion: "This is my red coat. I wear it in winter. I don't want to be cold!",
    presentacionEs: "Esta es mi chaqueta roja. Me la pongo en invierno. ¡No quiero tener frío!",
    orden: "Put the coat on!", ordenEs: "¡Ponte la chaqueta!",
    gracias: "Thank you! I am not cold now!", graciasEs: "¡Gracias! ¡Ya no tengo frío!" },
  { id: "boots", nombre: "yellow wellington boots", nombreEs: "botas de agua amarillas", color: "#f1c40f",
    parte: "feet", parteEs: "pies", plural: true,
    presentacion: "These are my yellow wellington boots. They keep my feet dry in the rain!",
    presentacionEs: "Estas son mis botas de agua amarillas. ¡Me mantienen los pies secos cuando llueve!",
    orden: "Put the boots on your feet!", ordenEs: "¡Ponte las botas en los pies!",
    gracias: "Thank you! My feet are dry!", graciasEs: "¡Gracias! ¡Tengo los pies secos!" },
  { id: "socks", nombre: "purple socks", nombreEs: "calcetines morados", color: "#9b59b6",
    parte: "feet", parteEs: "pies", plural: true,
    presentacion: "These are my purple socks. They keep my feet warm!",
    presentacionEs: "Estos son mis calcetines morados. ¡Me mantienen los pies calientes!",
    orden: "Put the socks on your feet!", ordenEs: "¡Ponte los calcetines en los pies!",
    gracias: "Thank you! My feet are warm!", graciasEs: "¡Gracias! ¡Tengo los pies calientes!" },
  { id: "trousers", nombre: "orange trousers", nombreEs: "pantalones naranjas", color: "#e67e22",
    parte: "legs", parteEs: "piernas", plural: true,
    presentacion: "These are my orange trousers. They cover my legs!",
    presentacionEs: "Estos son mis pantalones naranjas. ¡Me cubren las piernas!",
    orden: "Put the trousers on your legs!", ordenEs: "¡Ponte los pantalones en las piernas!",
    gracias: "Thank you! My legs are warm!", graciasEs: "¡Gracias! ¡Tengo las piernas calientes!" },
  { id: "pyjamas", nombre: "blue pyjamas", nombreEs: "pijama azul", color: "#5dade2",
    parte: "tummy", parteEs: "barriga", plural: true,
    presentacion: "These are my blue pyjamas. I wear them to bed!",
    presentacionEs: "Este es mi pijama azul. ¡Me lo pongo para dormir!",
    orden: "Put the pyjamas on!", ordenEs: "¡Ponte el pijama!",
    gracias: "Thank you! Now I can go to bed!", graciasEs: "¡Gracias! ¡Ya puedo ir a la cama!" },
  { id: "skirt", nombre: "pink skirt", nombreEs: "falda rosa", color: "#e84393",
    parte: "legs", parteEs: "piernas", plural: false, soloNina: true,
    presentacion: "This is my pink skirt. I love it!",
    presentacionEs: "Esta es mi falda rosa. ¡Me encanta!",
    orden: "Put the skirt on my legs!", ordenEs: "¡Ponme la falda en las piernas!",
    gracias: "Thank you! I love my skirt!", graciasEs: "¡Gracias! ¡Me encanta mi falda!" },
];

// Las prendas de este armario: la falda solo está en el de
// la niña; los pantalones están en los dos.
const PRENDAS_VISIBLES = PRENDAS.filter(
  (prenda) => !prenda.soloNina || genero() === "nina");

// Las partes del cuerpo que entran con el armario, tocables
// en el propio Leo.
const PARTES = [
  { id: "head", nombre: "head", nombreEs: "cabeza", plural: false },
  { id: "hands", nombre: "hands", nombreEs: "manos", plural: true },
  { id: "tummy", nombre: "tummy", nombreEs: "barriga", plural: false },
  { id: "legs", nombre: "legs", nombreEs: "piernas", plural: true },
  { id: "feet", nombre: "feet", nombreEs: "pies", plural: true },
];

const ELOGIOS = ["Yes! Well done!", "Great job!", "Perfect!", "That's right!"];

// Lo que Leo ha pedido tocar, si ha pedido algo. La ronda
// va en dos pasos atados: primero la prenda y después la
// parte del cuerpo donde va, para relacionarlas.
let pedido = null;
let paso = "prenda";

// Qué hace: dibuja una prenda con formas, en su color, para
//   verla dentro del armario abierto.
// Recibe: la prenda. Devuelve: su dibujo en SVG.
function dibujoPrenda(prenda) {
  const c = prenda.color;
  const dibujos = {
    hat: `<path d="M15 62 a35 30 0 0 1 70 0 z" fill="${c}"/><rect x="8" y="60" width="84" height="13" rx="6" fill="${c}"/><circle cx="50" cy="26" r="10" fill="#ffffff"/>`,
    gloves: `<path d="M28 78 V38 q0-14 12-14 q12 0 12 14 v40 z" fill="${c}"/><path d="M52 58 q14-8 16 4 q2 12-16 14 z" fill="${c}"/><rect x="26" y="76" width="28" height="12" rx="4" fill="#7d3c98"/>`,
    "t-shirt": `<path d="M32 22 L12 42 L28 56 L32 48 V84 H68 V48 L72 56 L88 42 L68 22 Q50 34 32 22 Z" fill="${c}"/>`,
    jumper: `<path d="M32 20 L14 78 L28 84 L32 56 V86 H68 V56 L72 84 L86 78 L68 20 Q50 32 32 20 Z" fill="${c}"/><rect x="32" y="76" width="36" height="10" fill="#ca6f1e"/>`,
    coat: `<path d="M32 18 L14 80 L28 86 L32 54 V88 H68 V54 L72 86 L86 80 L68 18 Q50 30 32 18 Z" fill="${c}"/><rect x="47" y="30" width="6" height="58" fill="#922b21"/><circle cx="50" cy="44" r="3.5" fill="#f1c40f"/><circle cx="50" cy="60" r="3.5" fill="#f1c40f"/>`,
    boots: `<path d="M24 14 h24 v44 l20 12 v14 H24 z" fill="${c}"/><path d="M56 14 h24 v44 l20 12 v14 H56 z" fill="${c}" opacity="0.82"/><rect x="24" y="80" width="44" height="8" fill="#b7950b"/><rect x="56" y="80" width="44" height="8" fill="#b7950b"/>`,
    socks: `<path d="M30 12 h22 v34 l18 14 q8 7 2 16 q-6 8-18 4 l-24-12 z" fill="${c}"/><rect x="30" y="12" width="22" height="10" fill="#ffffff"/>`,
    trousers: `<path d="M28 14 h44 l6 74 h-24 l-4-48 -4 48 H22 z" fill="${c}"/><rect x="28" y="14" width="44" height="10" fill="#ca6f1e"/>`,
    skirt: `<path d="M34 16 h32 l16 58 q1 8 -8 8 H26 q-9 0 -8 -8 z" fill="${c}"/><rect x="34" y="16" width="32" height="10" fill="#fd79a8"/>`,
    pyjamas: `<path d="M32 14 L14 42 L28 54 L32 46 V72 H68 V46 L72 54 L86 42 L68 14 Q50 26 32 14 Z" fill="${c}"/><path d="M34 74 h32 l4 22 h-16 l-4-14 -4 14 H30 z" fill="${c}" opacity="0.8"/><circle cx="50" cy="38" r="5" fill="#f9e79f"/>`,
  };
  return `<svg viewBox="0 0 100 100" role="img" aria-label="${prenda.nombre}">${dibujos[prenda.id]}</svg>`;
}

// Qué hace: dibuja la prenda puesta sobre Leo, en su sitio:
//   el gorro en la cabeza, los guantes en las manos, las
//   botas en los pies.
// Recibe: la prenda. Devuelve: su dibujo en SVG para Leo.
function dibujoPuesta(prenda) {
  const c = prenda.color;
  const dibujos = {
    hat: `<path d="M47 32 a38 32 0 0 1 76 0 z" fill="${c}"/><rect x="40" y="30" width="90" height="13" rx="6" fill="${c}"/><circle cx="85" cy="2" r="9" fill="#ffffff"/>`,
    gloves: `<circle cx="34" cy="146" r="14" fill="${c}"/><circle cx="136" cy="146" r="14" fill="${c}"/>`,
    "t-shirt": `<rect x="53" y="78" width="64" height="64" rx="16" fill="${c}"/>`,
    jumper: `<rect x="51" y="76" width="68" height="68" rx="16" fill="${c}"/><rect x="51" y="132" width="68" height="12" fill="#ca6f1e"/>`,
    coat: `<rect x="49" y="74" width="72" height="76" rx="16" fill="${c}"/><rect x="82" y="80" width="6" height="70" fill="#922b21"/><circle cx="85" cy="98" r="4" fill="#f1c40f"/><circle cx="85" cy="118" r="4" fill="#f1c40f"/>`,
    boots: `<path d="M50 196 h30 v18 l14 8 v10 H50 z" fill="${c}"/><path d="M88 196 h30 v18 l14 8 v10 H88 z" fill="${c}"/>`,
    socks: `<ellipse cx="66" cy="222" rx="17" ry="10" fill="${c}"/><ellipse cx="104" cy="222" rx="17" ry="10" fill="${c}"/>`,
    trousers: `<rect x="53" y="134" width="64" height="40" rx="8" fill="${c}"/><rect x="60" y="166" width="23" height="52" rx="8" fill="${c}"/><rect x="87" y="166" width="23" height="52" rx="8" fill="${c}"/>`,
    skirt: `<path d="M54 134 h62 l14 42 q1 8 -8 8 H48 q-9 0 -8 -8 z" fill="${c}"/>`,
    pyjamas: `<rect x="53" y="78" width="64" height="64" rx="16" fill="${c}"/><rect x="58" y="140" width="24" height="76" rx="8" fill="${c}" opacity="0.85"/><rect x="88" y="140" width="24" height="76" rx="8" fill="${c}" opacity="0.85"/><circle cx="85" cy="104" r="7" fill="#f9e79f"/>`,
  };
  return dibujos[prenda.id];
}

// Qué hace: Leo te pide que le pongas una prenda, con su
//   color y su parte del cuerpo en la misma frase, sin
//   repetir dos veces seguidas la misma.
// Recibe: nada. Devuelve: nada.
function pedirTocar() {
  // Si la noche te ha llevado al armario a por el pijama,
  // Leo pide el pijama, no ropa al azar.
  const tocaPijama =
    localStorage.getItem("ingles-leo-vivido-dormir") === "si" &&
    localStorage.getItem("ingles-leo-pijama-puesto") !== "si";
  let prenda = tocaPijama
    ? PRENDAS_VISIBLES.find((p) => p.id === "pyjamas")
    : PRENDAS_VISIBLES[Math.floor(Math.random() * PRENDAS_VISIBLES.length)];
  while (pedido && prenda.id === pedido.id) {
    prenda = PRENDAS_VISIBLES[Math.floor(Math.random() * PRENDAS_VISIBLES.length)];
  }
  pedido = prenda;
  paso = "prenda";
  const parte = PARTES.find((p) => p.id === prenda.parte);
  decir(`Put the ${prenda.nombre} on my ${parte.nombre}, please!`,
    `¡Ponme mi ${prenda.nombreEs} en mi ${parte.nombreEs}, por favor!`);
}

// Qué hace: responde a un toque, sea en una prenda del
//   armario o en una parte de Leo. La ronda ata la prenda
//   con su cuerpo: primero tocas la prenda que Leo pide y
//   después la parte donde va. Si tocas otra cosa, Leo dice
//   qué es y repite lo que busca, sin castigo.
// Recibe: qué se ha tocado y su frase de presentación.
// Devuelve: nada.
function alTocar(tipo, id, nombre, nombreEs, plural, presentacion, presentacionEs) {
  if (!pedido) {
    decir(presentacion, presentacionEs);
    return;
  }
  const aciertaPrenda = paso === "prenda" && tipo === "prenda" && id === pedido.id;
  const aciertaParte = paso === "parte" && tipo === "parte" && id === pedido.parte;
  if (aciertaPrenda) {
    paso = "parte";
    const parte = PARTES.find((p) => p.id === pedido.parte);
    document.querySelectorAll(`.zona-cuerpo[data-parte="${parte.id}"]`)
      .forEach((zona) => zona.classList.add("senalada"));
    decir(`Now touch my ${parte.nombre}!`,
      `¡Ahora toca mi ${parte.nombreEs}!`);
    return;
  }
  if (aciertaParte) {
    document.querySelectorAll(".zona-cuerpo.senalada")
      .forEach((zona) => zona.classList.remove("senalada"));
    // La prenda se le pone encima a Leo, donde has tocado.
    document.getElementById("ropa-puesta").innerHTML = dibujoPuesta(pedido);
    if (pedido.id === "pyjamas") {
      localStorage.setItem("ingles-leo-pijama-puesto", "si");
    }
    const gracias = pedido.gracias;
    const graciasEs = pedido.graciasEs;
    const esPijama = pedido.id === "pyjamas";
    pedido = null;
    // Puesto el pijama en la historia de la noche, Leo sigue
    // solo: tengo sueño, voy a dormir, descansa tú también.
    if (esPijama &&
        localStorage.getItem("ingles-leo-despedida-dormir") !== "si") {
      decir(gracias, graciasEs, () => {
        decir("I'm sleepy. I'm going to bed. Sleep well! See you tomorrow!",
          "Tengo sueño. Voy a dormir. ¡Que duermas bien! ¡Hasta mañana!",
          () => {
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
              document.getElementById("armario").hidden = true;
              decir("Good night!", "¡Buenas noches!");
            });
            preguntas.appendChild(boton);
            preguntas.hidden = false;
          });
      });
      return;
    }
    decir(gracias, graciasEs, pedirTocar);
    return;
  }
  const es = plural ? `No, these are my ${nombre}.` : `No, this is my ${nombre}.`;
  const esEs = plural ? `No, estos son mi ${nombreEs}.` : `No, esto es mi ${nombreEs}.`;
  if (paso === "prenda") {
    const parte = PARTES.find((p) => p.id === pedido.parte);
    decir(`${es} Put the ${pedido.nombre} on my ${parte.nombre}, please!`,
      `${esEs} ¡Ponme mi ${pedido.nombreEs} en mi ${parte.nombreEs}, por favor!`);
  } else {
    const parte = PARTES.find((p) => p.id === pedido.parte);
    decir(`${es} Now touch my ${parte.nombre}!`,
      `${esEs} ¡Ahora toca mi ${parte.nombreEs}!`);
  }
}

// Qué hace: pone el armario en marcha. Al abrirlo, Leo te
//   enseña su ropa y empieza a pedirte que toques prendas y
//   partes de su cuerpo. En tu grupo aparecen tus órdenes
//   para que Leo se vista, y él se pone la prenda encima.
// Recibe: nada. Devuelve: nada.
export function iniciarArmario() {
  const panel = document.getElementById("armario");
  const interior = document.getElementById("armario-interior");
  const preguntas = document.getElementById("preguntas");

  // Las prendas dentro del armario abierto, tocables.
  for (const prenda of PRENDAS_VISIBLES) {
    const boton = document.createElement("button");
    boton.type = "button";
    boton.className = "prenda";
    boton.innerHTML = dibujoPrenda(prenda);
    boton.setAttribute("aria-label", prenda.nombre);
    boton.addEventListener("click", () => alTocar(
      "prenda", prenda.id, prenda.nombre, prenda.nombreEs, prenda.plural,
      prenda.presentacion, prenda.presentacionEs));
    interior.appendChild(boton);
  }

  // Las partes del cuerpo, tocables en el propio Leo.
  document.querySelectorAll(".zona-cuerpo").forEach((zona) => {
    zona.addEventListener("click", () => {
      const parte = PARTES.find((p) => p.id === zona.dataset.parte);
      const presentacion = parte.plural
        ? `These are my ${parte.nombre}!` : `This is my ${parte.nombre}!`;
      const presentacionEs = parte.plural
        ? `¡Estos son mi ${parte.nombreEs}!` : `¡Esta es mi ${parte.nombreEs}!`;
      alTocar("parte", parte.id, parte.nombre, parte.nombreEs, parte.plural,
        presentacion, presentacionEs);
    });
  });

  document.getElementById("boton-armario").addEventListener("click", () => {
    // El armario se abre donde está el armario de verdad: el
    // panel vive dentro de la escena, junto a su mueble, y la
    // habitación se desplaza hasta él.
    document.getElementById("escena-interior").appendChild(panel);
    document.getElementById("boton-armario").hidden = true;
    localStorage.setItem("ingles-leo-vivido-armario", "si");
      ponerEstado("armario", "hecha");
    panel.hidden = false;
    ensenarMueble("wardrobe");
    const tocaPijama =
      localStorage.getItem("ingles-leo-vivido-dormir") === "si" &&
      localStorage.getItem("ingles-leo-pijama-puesto") !== "si";
    if (tocaPijama) {
      // La frase del pijama ya la dijo el plan al llevarte
      // al armario: al abrirlo pide directamente ponérselo.
      pedirTocar();
    } else {
      decir("I want to show you my clothes!",
        "¡Quiero enseñarte mi ropa!", pedirTocar);
    }

  });

  document.getElementById("boton-cerrar-armario").addEventListener("click", () => {
    panel.hidden = true;
    preguntas.hidden = true;
    pedido = null;
    document.querySelectorAll(".zona-cuerpo.senalada")
      .forEach((zona) => zona.classList.remove("senalada"));
    decir("OK! Let's play!", "¡Vale! ¡Vamos a jugar!");
  });
}

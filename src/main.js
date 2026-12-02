import "./style.css";
import { estado } from "./estado.js";
import { render } from "./dom.js";
import { renderNotas } from "./dom-notas.js";

console.table(estado.tareas);

const titulo = document.querySelector("h1");
titulo.textContent = "Gestor de tareas";
titulo.classList.add("titulo");

render();
renderNotas();

/* ===================== RETO 1: Predice antes de ejecutar =====================

const lista = document.querySelector("#lista");

const vivos = document.getElementsByClassName("prueba");
const foto = document.querySelectorAll(".prueba");
console.log("A:", vivos.length, foto.length);

const li = document.createElement("li");
li.className = "prueba";
li.textContent = "<b>Nueva</b>";
lista.append(li);
console.log("B:", vivos.length, foto.length);

const h1 = document.querySelector("h1");
h1.innerHTML = "<em>Gestor</em>";
console.log("C:", h1.textContent, h1.children.length);

console.log("D:", document.getElementById("#lista"));

// PREDICCIÓN (antes de ejecutar):
// A: 0 0
// B: 1 0
// C: Gestor 1
// D: null
// Texto que mostrará el li nuevo en pantalla: <b>Nueva</b> (literal, con las etiquetas visibles)

// EXPLICACIÓN (por qué sale lo que sale):
// A: 0 0 -> todavía no existe ningún elemento con la clase "prueba".
// B: 1 0 -> la HTMLCollection (getElementsByClassName) es VIVA y se actualiza
//    sola al añadir el li. La NodeList (querySelectorAll) es ESTÁTICA: es una
//    "foto" del momento de la consulta y sigue valiendo 0.
// C: Gestor 1 -> textContent devuelve solo el texto, sin etiquetas. innerHTML
//    metió un <em>, así que el h1 tiene 1 hijo elemento.
// D: null -> getElementById NO lleva "#": busca un id llamado "#lista", que no
//    existe, y devuelve null.
// Li nuevo: textContent trata todo como texto plano y no interpreta HTML, así
//    que se ve literalmente <b>Nueva</b>, sin negrita.

===================================================================== */
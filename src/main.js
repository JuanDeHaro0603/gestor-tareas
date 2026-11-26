import "./style.css";
import { estado } from "./estado.js";
import { contarPendientes, contarCompletadas } from "./tareas.js";

console.table(estado.tareas);

const pendientes = contarPendientes(estado.tareas);
const completadas = contarCompletadas(estado.tareas);

const titulo = document.querySelector("h1");
titulo.textContent = "Gestor de tareas";
titulo.classList.add("titulo");

const resumen = document.querySelector("#resumen");
resumen.textContent = `Tienes ${contarPendientes(estado.tareas)} tareas pendientes`;

const lista = document.querySelector("#lista");

const textos = ["Comprar pan", "Estudiar DOM", "Hacer ejercicio"];

textos.forEach((texto) => {
  const li = document.createElement("li");
  li.className = "demo";
  li.textContent = texto;
  lista.appendChild(li);
});

const items = document.querySelectorAll("li.demo");
items.forEach((li) => {
  li.textContent = "- " + li.textContent;
});

// 2b.1 · getElementById NO lleva "#": recibe solo el id, sin el símbolo.
// (querySelector sí lo necesita porque recibe un selector CSS completo.)
const listaPorId = document.getElementById("lista");

// 2b.2 · getElementsByClassName recibe el nombre de la clase SIN punto.
const demos = document.getElementsByClassName("demo");

// 3 · Error al usar forEach en una HTMLCollection:
// "Uncaught TypeError: demos.forEach is not a function"
// demos.forEach((li) => {
//   console.log(li);
// });

// 4 · Array.from convierte la HTMLCollection en un array real, que sí tiene forEach.
Array.from(demos).forEach((li) => {
  li.textContent = li.textContent.replace("- ", "✓ ");
});

// 5 · La HTMLCollection de getElementsByClassName es VIVA: se actualiza
// sola si se añaden o quitan elementos con esa clase en el DOM.
// La NodeList de querySelectorAll (mini-reto 2) es ESTÁTICA: es una "foto"
// del momento en que se hizo la consulta y no cambia aunque el DOM cambie.


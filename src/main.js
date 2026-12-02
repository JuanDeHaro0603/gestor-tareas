import "./style.css";
import { render } from "./dom.js";
import { estado } from "./estado.js";
import { agregarTarea, toggleTarea, borrarTarea } from "./tareas.js";


console.table(estado.tareas);



const titulo = document.querySelector("h1");
titulo.textContent = "Gestor de tareas";
titulo.classList.add("titulo");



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

render();
// Botón de modo oscuro
const btnTema = document.querySelector("#btn-tema");

btnTema.addEventListener("click", (e) => {
  console.log("Tipo de evento:", e.type);
  console.log("Elemento pulsado:", e.target);
  document.body.classList.toggle("oscuro");
});

// Formulario para crear tareas
const form = document.querySelector("#form-tarea");
const input = document.querySelector("#input-tarea");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const texto = input.value.trim();
  if (!texto) return;

  estado.tareas = agregarTarea(estado.tareas, texto);
  input.value = "";
  input.focus();
  render();
});

// Delegación de eventos en la lista (usa la const lista que ya tienes arriba)
lista.addEventListener("click", (e) => {
  const boton = e.target.closest("button[data-accion]");
  if (!boton) return;

  const li = boton.closest("li");
  const id = Number(li.dataset.id);
  const accion = boton.dataset.accion;

  if (accion === "toggle") {
    estado.tareas = toggleTarea(estado.tareas, id);
    render();
  } else if (accion === "borrar") {
    estado.tareas = borrarTarea(estado.tareas, id);
    render();
  }
});
import { estado } from "./estado.js";
import { contarPendientes, contarCompletadas } from "./tareas.js";

export function render() {
  const lista = document.querySelector("#lista");
  const resumen = document.querySelector("#resumen");

  // Vaciar la lista antes de pintar
  lista.replaceChildren();

  // Un li por cada tarea
  for (const tarea of estado.tareas) {
    const li = document.createElement("li");
    li.dataset.id = String(tarea.id); // genera data-id="..."

    if (tarea.completada) {
      li.classList.add("completada");
    }

    const span = document.createElement("span");
    span.textContent = tarea.texto;

    const btnToggle = document.createElement("button");
    btnToggle.textContent = tarea.completada ? "Desmarcar" : "Completar";
    btnToggle.dataset.accion = "toggle"; // genera data-accion="toggle"

    const btnBorrar = document.createElement("button");
    btnBorrar.textContent = "✕";
    btnBorrar.dataset.accion = "borrar"; // genera data-accion="borrar"

    li.append(span, btnToggle, btnBorrar);
    lista.append(li);
  }

  // Actualizar el resumen
  const pendientes = contarPendientes(estado.tareas);
  const completadas = contarCompletadas(estado.tareas);
  resumen.textContent = `${completadas} completadas · ${pendientes} pendientes`;
}
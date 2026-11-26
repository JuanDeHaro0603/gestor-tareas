import { estado } from "./estado.js";
import { contarPendientes } from "./tareas.js";

export function render() {
  const lista = document.querySelector("#lista");
  const resumen = document.querySelector("#resumen");

  // Vaciar la lista antes de pintar
  lista.replaceChildren();

  // Un li por cada tarea
  estado.tareas.forEach((tarea) => {
    const li = document.createElement("li");
    li.textContent = tarea.texto;

    if (tarea.completada) {
      li.classList.add("completada");
    }

    lista.append(li);
  });

  // Actualizar el resumen
  resumen.textContent = `Tienes ${contarPendientes(estado.tareas)} tareas pendientes`;
}
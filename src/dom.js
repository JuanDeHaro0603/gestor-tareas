import { estado } from "./estado.js";
import { contarPendientes, contarCompletadas } from "./tareas.js";

export function render() {
  // ERROR 1
  // (a) Síntoma: la lista no se pinta y en consola sale
  //     "Uncaught TypeError: Cannot read properties of null (reading 'replaceChildren')".
  // (b) Causa: getElementById("#lista") lleva "#", pero getElementById recibe solo
  //     el id. Busca un id llamado "#lista", no lo encuentra y devuelve null.
  //     Arreglo: getElementById("lista").
  const lista = document.getElementById("lista");
  const resumen = document.querySelector("#resumen");

  // ERROR 2
  // (a) Síntoma: solo se ve UNA tarea (la última) en lugar de las cinco.
  // (b) Causa: lista.replaceChildren() estaba DENTRO del bucle, así que en cada
  //     vuelta se borraba lo pintado en la anterior. Arreglo: vaciar una sola
  //     vez, antes del bucle.
  lista.replaceChildren();

  for (const tarea of estado.tareas) {
    const li = document.createElement("li");
    li.textContent = tarea.texto;

    // ERROR 3
    // (a) Síntoma: TODAS las tareas salen tachadas, incluso las pendientes, y el
    //     resumen dice 0 pendientes.
    // (b) Causa: "tarea.completada = true" usa "=" (ASIGNACIÓN), no comparación.
    //     Pone completada a true en cada tarea (modificando el estado) y la
    //     condición siempre es verdadera. Arreglo: if (tarea.completada),
    //     o con comparación estricta: tarea.completada === true.
    if (tarea.completada) {
      li.classList.add("completada");
    }

    lista.append(li);
  }

  // ERROR 4
  // (a) Síntoma: el resumen muestra el código fuente de la función
  //     ("function contarPendientes(tareas) {...}") en vez de un número.
  // (b) Causa: ${contarPendientes} nombra la función pero no la LLAMA: faltan los
  //     paréntesis y el argumento. Arreglo: contarPendientes(estado.tareas).
  resumen.textContent = `${contarCompletadas(estado.tareas)} completadas · ${contarPendientes(estado.tareas)} pendientes`;
}
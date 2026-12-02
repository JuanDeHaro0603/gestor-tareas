import { alumnos, esAprobado, calcularMedia, contarAprobados } from "./notas.js";

export function renderNotas() {
  const lista = document.querySelector("#lista-notas");
  const resumen = document.querySelector("#resumen-notas");

  lista.replaceChildren();

  // toSorted devuelve una COPIA ordenada: el array original no se modifica
  const ordenados = alumnos.toSorted((a, b) => b.nota - a.nota);

  ordenados.forEach((alumno) => {
    const li = document.createElement("li");
    li.textContent = `${alumno.nombre} — ${alumno.nota}`;
    li.classList.add(esAprobado(alumno) ? "aprobado" : "suspenso");
    lista.append(li);
  });

  resumen.textContent = `Media: ${calcularMedia(alumnos).toFixed(1)} · Aprobados: ${contarAprobados(alumnos)} de ${alumnos.length}`;
}
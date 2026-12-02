export const alumnos = [
  { nombre: "Ana", nota: 7.5 },
  { nombre: "Luis", nota: 4.2 },
  { nombre: "Marta", nota: 9 },
  { nombre: "Pablo", nota: 5 },
  { nombre: "Sara", nota: 3.8 },
];

// Para subir el aprobado a 6 solo hay que cambiar este número
export const NOTA_APROBADO = 5;

export function esAprobado(alumno) {
  return alumno.nota >= NOTA_APROBADO;
}

export function calcularMedia(alumnos) {
  const suma = alumnos.reduce((total, alumno) => total + alumno.nota, 0);
  return suma / alumnos.length;
}

export function contarAprobados(alumnos) {
  return alumnos.filter(esAprobado).length;
}
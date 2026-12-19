import { Asignatura, Calificacion, Calificaciones, Curso } from "../model/model";

const crearCalificacion = (asignatura: Asignatura): Calificacion => ({
  asignatura,
  nota: 0
})
export function inicializarCalificaciones(curso:Curso):Calificaciones {
    return curso.asignaturas.map(asignatura => (crearCalificacion(asignatura)))

}
const existeAsignatura = (calificaciones: Calificaciones, asignatura: Asignatura): boolean =>
  calificaciones.some(c => c.asignatura === asignatura)

function cambiarNota(
  calificaciones: Calificaciones,
  asignatura: Asignatura,
  incremento: number
): Calificaciones {
  if (!existeAsignatura(calificaciones, asignatura)) return calificaciones

  return calificaciones.map(c =>
    c.asignatura === asignatura
      ? { ...c, nota: Math.min(10, Math.max(0, c.nota + incremento)) }
      : c
  )
}

export const subirNota = (calificaciones: Calificaciones, asignatura: Asignatura) =>
  cambiarNota(calificaciones, asignatura, 1)

export const bajarNota = (calificaciones: Calificaciones, asignatura: Asignatura) =>
  cambiarNota(calificaciones, asignatura, -1)


export function añadirAsignatura(
  calificaciones: Calificaciones,
  asignatura: Asignatura
): Calificaciones {
  if (existeAsignatura(calificaciones, asignatura)) return calificaciones
  return [...calificaciones, crearCalificacion(asignatura)]
}

export function borrarAsignatura(
  calificaciones: Calificaciones,
  asignatura: Asignatura
): Calificaciones {
  if (!existeAsignatura(calificaciones, asignatura)) return calificaciones
  return calificaciones.filter(c => c.asignatura !== asignatura)
}

export function calcularMedia(calificaciones: Calificaciones): number {
  if (calificaciones.length === 0) return 0
  const suma = calificaciones.reduce((acc, c) => acc + c.nota, 0)
  return Number((suma / calificaciones.length).toFixed(2))
}

export const ponerNotasACero = (calificaciones: Calificaciones): Calificaciones =>
  calificaciones.map(c => ({ ...c, nota: 0 }))

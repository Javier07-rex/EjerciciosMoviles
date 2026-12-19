import cursos from "../data/asignaturas.json" with {type:"json"}

export type Asignatura = string
export type Asignaturas = Array<Asignatura>
export type Curso ={
    id:string,
    nombre:string,
    asignaturas:Asignaturas
}
export type Cursos = Array<Curso>
export type Calificacion = {
    asignatura:Asignatura,
    nota:number
}
export type Calificaciones = Array<Calificacion>

export type Boletin = {
    nombre:string,
    apellidos:string,
    nombreCurso:string,
    calificacion:Calificaciones
}
export const CURSOS:Cursos = cursos
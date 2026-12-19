import { Curso, CURSOS } from "../model/model";

export function getCurso(idCurso: string): Curso {
  const encontrado = CURSOS.find((c) => c.id === idCurso);
  if (!encontrado) {
    throw new Error(`Curso no encontrado`);
  }
  const curso: Curso = encontrado;
  return curso;
}

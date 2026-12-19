import { Respuesta } from "@/model/Respuesta";

// Vive en memoria: se reinicia si se recarga la app
const respuestas: Respuesta[] = [];

export function guardarRespuesta(respuesta: Respuesta) {
  respuestas.push(respuesta);
}

export function obtenerRespuestas(): Respuesta[] {
  return respuestas;
}
const enunciados: string[] = [];

export function guardarEnunciado(texto: string) {
  enunciados.push(texto);
}

export function obtenerEnunciados(): string[] {
  return enunciados;
}

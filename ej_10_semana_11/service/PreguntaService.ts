import { PreguntaTest } from "@/model/PreguntaTest";
import axios from "axios";

const ASPECTOS = [
  "su historia",
  "su arquitectura",
  "su ubicación",
  "su época de construcción",
  "curiosidades poco conocidas",
  "quién la construyó o la diseñó",
  "los materiales con los que está hecha",
  "su importancia cultural",
];

export async function generarPregunta(
  lugar: string,
  yaPreguntadas: string[] = [],
): Promise<PreguntaTest> {
  const aspecto = ASPECTOS[Math.floor(Math.random() * ASPECTOS.length)];

  const evitar = yaPreguntadas.length
    ? ` No repitas ninguna de estas preguntas: ${yaPreguntadas.join(" | ")}.`
    : "";

  const prompt = `Genera una pregunta de tipo test con 4 opciones sobre el lugar ${lugar}, centrada en ${aspecto}.${evitar} La respuesta deberá ser un documento json con estos campos: {enunciado,opciones,respuesta_correcta} siendo enunciado el texto de la pregunta, opciones una lista con las posibles respuestas y respuesta_correcta la respuesta correcta. Devuelve exclusivamente un json válido. No utilices bloques Markdown ni añadas explicaciones ni texto adicional`;

  const respuesta = await axios.post(
    "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent",
    {
      systemInstruction: {
        parts: [
          {
            text: "Eres un generador de preguntas tipo test sobre lugares famosos. Generas preguntas diferentes cada vez",
          },
        ],
      },
      contents: [{ role: "user", parts: [{ text: prompt }] }],
      generationConfig: {
        responseMimeType: "application/json",
        temperature: 1.2,
      },
    },
    {
      headers: {
        "x-goog-api-key": process.env.EXPO_PUBLIC_GEMINI_KEY,
        "content-type": "application/json",
      },
    },
  );

  const texto: string = respuesta.data.candidates[0].content.parts[0].text;
  const limpio = texto.replace(/```json|```/g, "").trim();
  return JSON.parse(limpio) as PreguntaTest;
}

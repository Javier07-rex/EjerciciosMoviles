import { Respuesta } from "@/model/Respuesta";
import axios from "axios";

export async function generarConsejo(respuestas: Respuesta[]): Promise<string> {
  const prompt = `Te voy a mandar las preguntas que me ha hecho un generador de test y si las he respondido bien o mal. Quiero que me digas tu opinión personal, con mis puntos fuertes, mis puntos débiles y en qué debo mejorar para aprender. No quiero que comentes una por una mis respuestas, solo quiero una opinión global y consejos para mejorar. Si no mando las preguntas y respuestas, ponme un mensaje motivador para empezar a jugar. Utiliza Markdown para estructurar la respuesta: usa títulos, negritas para destacar conceptos importantes, listas cuando enumeres consejos, párrafos cortos y emojis cuando sea relevante y motivador. No uses tablas. Mis respuestas en formato {lugar, pregunta, correcto} son: ${JSON.stringify(respuestas)}`;

  const respuesta = await axios.post(
    "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent",
    {
      systemInstruction: {
        parts: [
          {
            text: "Eres un experto profesor que da sabios consejos a los estudiantes para mejorar su rendimiento y aprendizaje",
          },
        ],
      },
      contents: [{ role: "user", parts: [{ text: prompt }] }],
    },
    {
      headers: {
        "x-goog-api-key": process.env.EXPO_PUBLIC_GEMINI_KEY,
        "content-type": "application/json",
      },
    },
  );

  return respuesta.data.candidates[0].content.parts[0].text as string;
}

import { temaClaro } from "@/themes/TemaClaro";
import { temaOscuro } from "@/themes/TemaOscuro";
import { useColorScheme } from "react-native";

export function useTema() {
  const estilo = useColorScheme();
  const cambioEstilo = estilo === "dark" ? temaOscuro : temaClaro;
  return cambioEstilo;
}

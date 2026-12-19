import { temaClaro } from "@/themes/TemaClaro";
import { temaOscuro } from "@/themes/TemaOscuro";
import { useColorScheme } from "react-native";
import { MD3Theme } from "react-native-paper";

export function useTema(): MD3Theme {
  const tema = useColorScheme();
  return tema === "dark" ? temaOscuro : temaClaro;
}

import { MD3LightTheme, MD3Theme } from "react-native-paper";

export const temaClaro: MD3Theme = {
  ...MD3LightTheme,
  roundness: 2,
  colors: {
    ...MD3LightTheme.colors,
    primary: "#2196f3",
    secondary: "#2196f3",
    background: "#F0f2f5",
    surface: "#F8fafc",
    onSurfaceDisabled: "#90A4AE",
    outlineVariant: "#E3EDF7",
  },
};

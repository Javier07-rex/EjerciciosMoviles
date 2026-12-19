import { MD3LightTheme, MD3Theme } from "react-native-paper";

export const temaOscuro: MD3Theme = {
  ...MD3LightTheme,
  roundness: 2,
  colors: {
    ...MD3LightTheme.colors,
    primary: "#64b5f6",
    secondary: "#42a5f5",
    background: "#151b23",
    surface: "#202b38",
    onSurfaceDisabled: "#718096",
    outlineVariant: "#344454",
  },
};

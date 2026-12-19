import { StyleSheet } from "react-native";

export const GlobalStyles = StyleSheet.create({
  contenedor: {
    flex: 1,
    backgroundColor: "#f0f2f5",
    padding: 12,
  },
  titulo: {
    marginVertical: 32,
    fontWeight: "bold",
    textAlign: "center",
  },
  imagen: {
    width: "100%",
    aspectRatio: 1,
    alignItems: "center",
    marginBottom: 20,
    borderRadius: 25,
    resizeMode: "cover",
  },
});

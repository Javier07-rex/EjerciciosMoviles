import { useTema } from '@/hooks/useTema'
import { Stack } from 'expo-router'
import { StyleSheet } from 'react-native'

export default function _layout() {
  const tema = useTema()
  return (
    <Stack screenOptions={{
      headerTintColor: "white",
      headerStyle: { backgroundColor: tema.colors.primary }
    }}>
      <Stack.Screen name="index" options={{ title: "Elige un Lugar" }}></Stack.Screen>
      <Stack.Screen name="ResultadoOK" options={{ title: "Correcto" }}></Stack.Screen>
      <Stack.Screen name="ResultadoError"
        options={{ title: "Incorrecto", headerStyle: { backgroundColor: "#B3261E" } }}
      />
    </Stack>
  )
}

const styles = StyleSheet.create({})
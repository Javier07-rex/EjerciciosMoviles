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
      <Stack.Screen name="index" options={{ title: "Lugares del Mundo" }}></Stack.Screen>
    </Stack>
  )
}

const styles = StyleSheet.create({})
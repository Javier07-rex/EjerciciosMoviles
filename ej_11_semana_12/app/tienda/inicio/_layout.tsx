import { useTema } from '@/hooks/useTema'
import { Stack } from 'expo-router'
import { StyleSheet, Text } from 'react-native'

export default function _layout() {
  const tema = useTema()
  return (
    <Stack screenOptions={{title:"PC Piezas", headerStyle:{backgroundColor:tema.colors.primary}, headerTitleStyle:{color:tema.colors.onPrimary}}}>
      <Text>_layout</Text>
    </Stack>
  )
}

const styles = StyleSheet.create({})
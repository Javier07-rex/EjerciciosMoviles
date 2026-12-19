import { useTema } from '@/hooks/useTema'
import { useRouter } from 'expo-router'
import { StyleSheet, View } from 'react-native'
import { Button, Icon, Text } from 'react-native-paper'

export default function ResultadoOK() {
  const tema = useTema()
  const router = useRouter()

  return (
    <View style={styles.contenedor}>
      <View style={[styles.circulo, { backgroundColor: tema.colors.primaryContainer }]}>
        <Icon source="trophy" size={110} color={tema.colors.primary} />
      </View>

      <Text variant="headlineMedium" style={styles.centrado}>¡Respuesta correcta!</Text>
      <Text variant="bodyLarge" style={styles.centrado}>¡Enhorabuena! Has acertado la pregunta.</Text>

      <Button mode="contained" style={styles.boton} onPress={() => router.back()}>
        Siguiente pregunta
      </Button>
      <Button
        mode="outlined"
        onPress={() => {
          router.back()
          router.back()
        }}
      >
        Cambiar de lugar
      </Button>
    </View>
  )
}

const styles = StyleSheet.create({
  contenedor: { flex: 1, padding: 24, justifyContent: 'center' },
  circulo: {
    width: 220,
    height: 220,
    borderRadius: 110,
    alignSelf: 'center',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 32,
  },
  centrado: { textAlign: 'center', marginBottom: 16 },
  boton: { marginBottom: 12 },
})
import { useTema } from '@/hooks/useTema'
import { PreguntaTest } from '@/model/PreguntaTest'
import { guardarEnunciado, guardarRespuesta, obtenerEnunciados } from '@/repository/RespuestaRepository'
import { generarPregunta } from '@/service/PreguntaService'
import { Stack, useFocusEffect, useLocalSearchParams, useRouter } from 'expo-router'
import { useCallback, useState } from 'react'
import { Alert, StyleSheet, View } from 'react-native'
import { ActivityIndicator, Button, Text } from 'react-native-paper'

export default function Pregunta() {
  const params = useLocalSearchParams<{ nombre: string; ciudad: string; pais: string }>()
  const router = useRouter()
  const tema = useTema()

  const [pregunta, setPregunta] = useState<PreguntaTest>()
  const [correctas, setCorrectas] = useState(0)
  const [incorrectas, setIncorrectas] = useState(0)

  const nombreLugar = params.nombre

  const inicializarPregunta = useCallback(() => {
    setPregunta(undefined)
    generarPregunta(nombreLugar, obtenerEnunciados().slice(-10))
      .then((p) => {
        guardarEnunciado(p.enunciado)
        setPregunta(p)
      })
      .catch((err) => Alert.alert('Error', err.message))
  }, [nombreLugar])

  useFocusEffect(inicializarPregunta)

  function evaluarRespuesta(respuesta: string) {
    if (!pregunta) return

    guardarRespuesta({
      lugar: nombreLugar,
      pregunta: pregunta.enunciado,
      correcto: respuesta === pregunta.respuesta_correcta,
    })
    if (respuesta === pregunta.respuesta_correcta) {
      setCorrectas(correctas + 1)
      router.push('/quiz/ResultadoOK')
    } else {
      setIncorrectas(incorrectas + 1)
      router.push({
        pathname: '/quiz/ResultadoError',
        params: { respuestaCorrecta: pregunta.respuesta_correcta },
      })
    }
  }

  return (
    <View style={styles.contenedor}>
      <Stack.Screen
        options={{
          headerTitle: () => (
            <View>
              <Text variant="titleMedium" style={styles.blanco}>Preguntas sobre...</Text>
              <Text variant="bodySmall" style={styles.blanco}>
                {`${nombreLugar} (${params.ciudad}, ${params.pais})`}
              </Text>
            </View>
          ),
        }}
      />

      <View style={styles.fila}>
        <Text variant="titleMedium">Correctas: {correctas}</Text>
        <Text variant="titleMedium">Incorrectas: {incorrectas}</Text>
      </View>

      {pregunta === undefined ? (
        <View style={styles.centrado}>
          <ActivityIndicator animating={true} size="large" color={tema.colors.primary} />
        </View>
      ) : (
        <View style={styles.centrado}>
          <Text variant="titleLarge" style={styles.enunciado}>{pregunta.enunciado}</Text>
          {pregunta.opciones.map((opcion) => (
            <Button
              key={opcion}
              mode="outlined"
              style={styles.boton}
              onPress={() => evaluarRespuesta(opcion)}
            >
              {opcion}
            </Button>
          ))}
        </View>
      )}
    </View>
  )
}

const styles = StyleSheet.create({
  contenedor: { flex: 1, padding: 16 },
  fila: { flexDirection: 'row', justifyContent: 'space-between' },
  centrado: { flex: 1, justifyContent: 'center' },
  enunciado: { marginBottom: 24 },
  boton: { marginBottom: 12 },
  blanco: { color: 'white' },
})
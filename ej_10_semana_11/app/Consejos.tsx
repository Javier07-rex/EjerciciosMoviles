import { MENSAJE_INICIAL } from '@/constants/mensajes'
import { obtenerRespuestas } from '@/repository/RespuestaRepository'
import { generarConsejo } from '@/service/ConsejoService'
import { useFocusEffect } from 'expo-router'
import { useCallback, useState } from 'react'
import { Alert, ScrollView, StyleSheet } from 'react-native'
import Markdown from 'react-native-markdown-display'
import { ActivityIndicator } from 'react-native-paper'

export default function Consejos() {
  const [consejo, setConsejo] = useState<string>()

  // Se ejecuta cada vez que la pestaña recibe el foco
  const inicializarConsejo = useCallback(() => {
    const respuestas = obtenerRespuestas()
    if (respuestas.length === 0) {
      setConsejo(MENSAJE_INICIAL)
      return
    }
    setConsejo(undefined)
    generarConsejo(respuestas)
      .then(setConsejo)
      .catch((err) => Alert.alert('Error', err.message))
  }, [])

  useFocusEffect(inicializarConsejo)

  if (consejo === undefined) {
    return <ActivityIndicator animating={true} size="large" style={styles.cargando} />
  }

  return (
    <ScrollView contentContainerStyle={styles.contenedor}>
      <Markdown style={estilosMarkdown}>{consejo}</Markdown>
    </ScrollView>
  )
}

const estilosMarkdown = StyleSheet.create({
  heading1: { fontSize: 26, fontWeight: 'bold', marginBottom: 8 },
  heading2: { fontSize: 22, fontWeight: 'bold', marginBottom: 8 },
  heading3: { fontSize: 18, fontWeight: 'bold', marginBottom: 8 },
  paragraph: { fontSize: 16, marginBottom: 12 },
  strong: { fontWeight: 'bold' },
  bullet_list: { marginBottom: 12 },
})

const styles = StyleSheet.create({
  contenedor: { padding: 16 },
  cargando: { flex: 1, justifyContent: 'center' },
})
import React, { useEffect, useMemo, useState } from 'react'
import { FlatList, StyleSheet } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { FAB, PaperProvider, Text } from 'react-native-paper'
import { CURSOS } from './model/model'
import type { Calificaciones, Curso } from './model/model'
import {
  inicializarCalificaciones, subirNota, bajarNota, añadirAsignatura,
  borrarAsignatura, calcularMedia, ponerNotasACero
} from './utils/CalificacionUtils'

import CuadroTextoRotulado from './components/CuadroTextoRotulado'
import CursoPicker from './components/CursoPicker'
import VisorCalificacion from './components/VisorCalificacion'
import FormularioNuevaAsignatura from './components/FormularioNuevaAsignatura'

export default function App() {
  const [nombre, setNombre] = useState("")
  const [apellidos, setApellidos] = useState("")
  const [curso, setCurso] = useState<Curso>(CURSOS[0])
  const [calificaciones, setCalificaciones] = useState<Calificaciones>(
    inicializarCalificaciones(CURSOS[0])
  )
  const [fbAbierto, setFbAbierto] = useState(false)
  const [alertaVisible, setAlertaVisible] = useState(false)
  useEffect(() => {
    setCalificaciones(inicializarCalificaciones(curso))
  }, [curso])
  
  const notaMedia = useMemo(() => calcularMedia(calificaciones), [calificaciones])
  const accionNuevaAsignatura = () => setAlertaVisible(true)
  const accionBorrarNotas = () => setCalificaciones(ponerNotasACero(calificaciones))
  const cancelarFormulario = () => setAlertaVisible(false)
  const aceptarFormulario = (nombreAsignatura: string) => {
    setCalificaciones(añadirAsignatura(calificaciones, nombreAsignatura))
    setAlertaVisible(false)
  }

  return (
    <PaperProvider>
      <SafeAreaView style={styles.contenedor}>
        <Text variant="titleLarge" style={styles.titulo}>Mis notas</Text>

        <CuadroTextoRotulado
          rotulo="Nombre"
          placeholder="Ejemplo: Juan Diego"
          value={nombre}
          onChangeText={setNombre}
        />
        <CuadroTextoRotulado
          rotulo="Apellidos"
          placeholder="Ejemplo: Bolívar Ramos"
          value={apellidos}
          onChangeText={setApellidos}
        />

        <CursoPicker rotulo="Curso" curso={curso} onChangeCurso={setCurso} />
        <FlatList
          style={styles.lista}
          data={calificaciones}
          keyExtractor={item => item.asignatura}
          renderItem={({ item }) => (
            <VisorCalificacion
              calificacion={item}
              onPressSubirNota={() => setCalificaciones(subirNota(calificaciones, item.asignatura))}
              onPressBajarNota={() => setCalificaciones(bajarNota(calificaciones, item.asignatura))}
              onPressBorrarAsignatura={() => setCalificaciones(borrarAsignatura(calificaciones, item.asignatura))}
            />
          )}
        />
        <Text variant="titleLarge" style={styles.media}>Nota media: {notaMedia}</Text>
        <FAB.Group
          visible
          open={fbAbierto}
          icon={fbAbierto ? 'close' : 'plus'}
          onStateChange={({ open }) => setFbAbierto(open)}
          backdropColor="rgba(0,0,0,0.8)"
          actions={[
            { icon: 'plus', label: 'Nueva asignatura', onPress: accionNuevaAsignatura },
            { icon: 'delete', label: 'Borrar notas', onPress: accionBorrarNotas }
          ]}
        />

        <FormularioNuevaAsignatura
          visible={alertaVisible}
          onPressAceptar={aceptarFormulario}
          onPressCancelar={cancelarFormulario}
        />
      </SafeAreaView>
    </PaperProvider>
  )
}

const styles = StyleSheet.create({
  contenedor: { flex: 1, backgroundColor: '#F4F6F8', padding: 20, gap: 16 },
  titulo: { textAlign: 'center', fontWeight: 'bold' },
  lista: { flex: 1 },
  media: { textAlign: 'center' }
})
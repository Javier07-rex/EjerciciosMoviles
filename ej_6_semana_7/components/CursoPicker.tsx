import { View, StyleSheet } from 'react-native'
import React, { useEffect, useState } from 'react'
import { Text } from 'react-native-paper'
import { Picker } from '@react-native-picker/picker'
import { CURSOS } from '../model/model'
import type { Curso } from '../model/model'

type CursoPickerProps = {
  rotulo: string
  curso: Curso
  onChangeCurso: (curso: Curso) => void
}

export default function CursoPicker({ rotulo, curso, onChangeCurso }: CursoPickerProps) {
  const [idCursoSeleccionado, setIdCursoSeleccionado] = useState<string>(curso.id)
  useEffect(() => {
    const nuevoCurso = CURSOS.find(c => c.id === idCursoSeleccionado)
    if (nuevoCurso) onChangeCurso(nuevoCurso)
  }, [idCursoSeleccionado])

  return (
    <View>
      <Text variant="labelMedium">{rotulo}</Text>
      <View style={styles.contenedorPicker}>
        <Picker
          selectedValue={idCursoSeleccionado}
          onValueChange={(valor) => setIdCursoSeleccionado(valor)}
          style={styles.picker}
        >
          {CURSOS.map(c => (
            <Picker.Item key={c.id} label={c.nombre} value={c.id} />
          ))}
        </Picker>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  contenedorPicker: {
    borderWidth: 1,
    borderColor: '#79747E',
    borderRadius: 4,
    backgroundColor: '#FFFBFE'
  },
  picker: {
    marginLeft: 8,
    color: '#1C1B1F'
  }
})
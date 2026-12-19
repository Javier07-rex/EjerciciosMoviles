import { Modal, Pressable, StyleSheet, Text, View } from 'react-native'
import React, { useState } from 'react'
import CuadroTexto from './components/CuadroTexto';
import Boton from './components/Boton';
import { getNivel } from './service/NivelImcService';
import Resultado from './components/Resultado';


export default function App() {
  const [peso, setPeso] = useState('')
  const [altura, setAltura] = useState('')
  const [imc, setImc] = useState(-1)

  const calcularImc = () => {
    const resultado = parseFloat(peso) / Math.pow(parseFloat(altura), 2)
    console.log(peso, altura, resultado)
    setImc(resultado)
  }

  return (
    <View style={styles.contenedor}>
      <Text style={styles.titulo}>Calculadora IMC</Text>
      <CuadroTexto
        icono={"scale-bathroom"}
        placeholder={"Introduce tu peso en Kilos"}
        value={peso}
        onChangeText={setPeso}
      ></CuadroTexto>
      <CuadroTexto
        icono={"human-male-height"}
        placeholder={"Introduce tu altura en metros"}
        value={altura}
        onChangeText={setAltura}
      ></CuadroTexto>
      <Boton texto={"Calcular IMC"} onPress={calcularImc} ></Boton>
      {imc !== -1 && <Resultado imc={imc} />}
      <View>
        {imc !== -1 && <Pressable style={styles.overlay} />}
        <Modal
          visible={imc !== -1}
          transparent
          animationType="slide"
          onRequestClose={() => setImc(-1)}
        >
          <Pressable style={{ flex: 1 }} onPress={() => setImc(-1)} />
              <View style={styles.pestana}>
            <Resultado imc={imc} />
          </View>
        </Modal>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  contenedor: {
    flex: 1,
    flexDirection: "column",
    alignItems: "center",
    padding: 20,
    gap: 16,
    backgroundColor: "#f0f4f8"
  },
  titulo: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#1f2937",
    marginTop: 32,
    marginBottom: 16,
  },
  overlay: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    backgroundColor: 'rgba(0,0,0,0.5)',
    zIndex: 80,
  },
  pestana: {
    position: 'absolute',
    bottom: 0,
    backgroundColor: 'white',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    height: '70%',
    padding: 10,
  },
})
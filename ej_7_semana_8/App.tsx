import { ActivityIndicator, Alert, FlatList, StyleSheet, Text, View } from 'react-native'
import React, { useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import ConsultadorNombre from './components/ConsultadorNombre'
import { Paises } from './model/Pais'
import { obtenerProbabilidades } from './service/NombreService'
import VisorPais from './components/VisorPais'

export default function App() {
  const [paises, setListaPaises] = useState<Paises>([])
  const [cargando, setcargando] = useState<boolean>(false)

  function accionConsultarNombre(nombre: string) {
    console.log(nombre)
    setcargando(true)
    obtenerProbabilidades(nombre)
      .then(p => {
        console.log(p)
        setListaPaises(p)
      })
      .catch(error => Alert.alert("Error", error.message))
      .finally(() => setcargando(false))
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#f3f4f6" }}>
      <ConsultadorNombre onConsultar={accionConsultarNombre} bloqueado={cargando}></ConsultadorNombre>
      {cargando ? (
        <ActivityIndicator size={"large"}></ActivityIndicator>
      ) : (
        <FlatList
          data={paises}
          keyExtractor={item => item.country_id}
          renderItem={({ item }) => <VisorPais pais={item} />}
          ListEmptyComponent={
            <View style={styles.vacio}>
              <Text>No se encontraron resultados</Text>
            </View>
          }
          contentContainerStyle={{ flexGrow: 1 }}
        ></FlatList>
      )}
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  vacio: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
})
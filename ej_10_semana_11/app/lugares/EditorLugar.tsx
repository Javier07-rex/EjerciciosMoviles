import { LugarCompleto } from '@/model/Lugar'
import { actualizarLugar, crearLugar } from '@/service/LugarService'
import { GlobalStyles } from '@/styles/GlobalStyles'
import { Image } from 'expo-image'
import { Stack, useLocalSearchParams, useRouter } from 'expo-router'
import { useEffect, useState } from 'react'
import { Alert, ScrollView, StyleSheet, View } from 'react-native'
import { Button, Text, TextInput } from 'react-native-paper'


export default function EditorLugar() {
  const [id, setId] = useState("")
  const [nombre, setNombre] = useState("")
  const [pais, setPais] = useState("")
  const [ciudad, setCiudad] = useState("")
  const [urlFoto, setUrlFoto] = useState("")
  const [descripcion, setDescripcion] = useState("")
  const [lugarEditado, setLugarEditado] = useState<LugarCompleto | undefined>(undefined)
  const { lugar } = useLocalSearchParams<{ lugar?: string }>()
  const router = useRouter()

  function botonAceptarPulsado() {
    if (lugarEditado === undefined) {
      crearLugar(nombre, pais, ciudad, urlFoto, descripcion)
        .then(() => router.back())
        .catch((err) => Alert.alert(err.message))
      return
    }
    actualizarLugar(id,nombre,pais,ciudad,urlFoto,descripcion)
      .then(() => router.back())
      .catch((err) => Alert.alert(err.message))
  }
  function inicializarLugarEditado() {
    if (lugar === undefined) return
    const l: LugarCompleto = JSON.parse(lugar)
    setId(l.id)
    setLugarEditado(l)
    setNombre(l.nombre)
    setPais(l.pais)
    setCiudad(l.ciudad)
    setUrlFoto(l.foto)
    setDescripcion(l.descripcion)
  }
  useEffect(inicializarLugarEditado, [])

  return (
    <Stack.Screen name='' options={{
      title:lugarEditado === undefined ? "Nuevo Lugar" : "Editando Lugar",
      presentation: lugarEditado === undefined? 'formSheet': "card"
      }}>
    <View style={GlobalStyles.contenedor}>
      <ScrollView>
        <Text variant="titleLarge" style={GlobalStyles.titulo}>{lugarEditado === undefined ? "Nuevo Lugar" : "Editando Lugar"}</Text>
        <Image source={urlFoto === "" ?
          require("../../assets/images/sin_imagen.png")
          :
          urlFoto
        }
          style={{ width: 200, height: 200, alignSelf: "center", justifyContent: "center", marginBottom: 5 }}
          contentFit="cover">
        </Image>
        <TextInput placeholder="Nombre" mode="outlined" value={nombre} style={{ margin: 5 }} onChangeText={setNombre}></TextInput>
        <TextInput placeholder="Pais" mode="outlined" value={pais} style={{ margin: 5 }} onChangeText={setPais}></TextInput>
        <TextInput placeholder="Ciudad" mode="outlined" value={ciudad} style={{ margin: 5 }} onChangeText={setCiudad}></TextInput>
        <TextInput placeholder="URL de la Foto" mode="outlined" value={urlFoto} style={{ margin: 5 }} onChangeText={setUrlFoto}></TextInput>
        <TextInput placeholder="Descripción" mode="outlined" multiline style={{ minHeight: 120, margin: 5 }} contentStyle={{ textAlignVertical: "top" }} value={descripcion} onChangeText={setDescripcion}></TextInput>
        <Button mode="contained" onPress={botonAceptarPulsado} style={{ margin: 5 }}>Aceptar</Button>
        <Button mode="outlined" onPress={() => router.back()} style={{ margin: 5 }}>Cancelar</Button>
      </ScrollView>
    </View>
    </Stack.Screen>
  )
}

const styles = StyleSheet.create({

})
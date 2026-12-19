import { LugarCompleto } from '@/model/Lugar'
import { BorrarLugar, cargarLugarCompleto } from '@/service/LugarService'
import { GlobalStyles } from '@/styles/GlobalStyles'
import { Image } from 'expo-image'
import { Stack, useLocalSearchParams, useRouter } from 'expo-router'
import { useEffect, useState } from 'react'
import { Alert, StyleSheet, View } from 'react-native'
import { Button, IconButton, Text } from 'react-native-paper'

export type DetalleLugar = {
  id: string
}
export default function DetalleLugar() {
  const { id } = useLocalSearchParams<DetalleLugar>()
  const [Lugar, setLugar] = useState<LugarCompleto | undefined>(undefined)
  const router = useRouter()
  function inicializarLugarCompleto() {
    cargarLugarCompleto(id)
      .then((l) => setLugar(l))
      .catch((err) => Alert.alert(err.message))
  }
  useEffect(inicializarLugarCompleto, [id])

  function borrar() {
    BorrarLugar(id)
      .then(() => router.back())
      .catch((err) => Alert.alert(err.message))
  }
  function botonBorrarPulsado() {
    Alert.alert(
      "Se va a borrar el lugar. ¿Desea continuar?",
      "El lugar eliminado no podrá ser recuperado",
      [
        { text: "Cancelar", style: "cancel" },
        { text: "Aceptar", onPress: borrar },
      ]
    )
  }
  function botonEditarPulsado() {
    router.push(
      {
        pathname: "/lugares/EditorLugar",
        params: { lugar: JSON.stringify(Lugar) }
      })
  }
  function navIndex() {
    router.back()
  }
  return (
    <Stack.Screen name='' options={{
      headerTitle: () =>
        <View>
          <Text style={{ fontWeight: "bold", color: "white", fontSize: 18 }} >{Lugar?.nombre}</Text>
          <Text style={{ color: "#e3f2fd", fontSize: 12 }}>{Lugar?.ciudad + ", " + Lugar?.pais}</Text>
        </View>,
      headerRight: () =>
        <View style={{flexDirection:"row-reverse"}}>
          <IconButton icon={"delete"} size={24} iconColor="white" onPress={botonBorrarPulsado}></IconButton>
          <IconButton icon={"pencil"} size={24} iconColor="white" onPress={botonEditarPulsado}></IconButton>
        </View>
    }}>
      <View style={GlobalStyles.contenedor}>
        {Lugar !== undefined ?
          <View>
            <Image source={Lugar.foto} style={GlobalStyles.imagen} contentFit="cover" ></Image>
            <Text variant="bodyMedium">{Lugar.descripcion}</Text>
            <Button onPress={navIndex} mode="contained" style={{ marginTop: 20 }}>Salir</Button>
            <View style={{ flexDirection: "row", justifyContent: "flex-end", marginTop: 40 }}>

            </View>
          </View>
          :
          <></>}
      </View>
    </Stack.Screen>
  )
}

const styles = StyleSheet.create({})
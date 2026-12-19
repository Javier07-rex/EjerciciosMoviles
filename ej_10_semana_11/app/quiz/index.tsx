import { ListaLugares } from '@/model/Lugar';
import axios from 'axios';
import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { Alert, FlatList, Image, Platform, Pressable, StyleSheet, useWindowDimensions } from 'react-native';

export default function index() {
  const IP_FAKEAPI = Platform.OS === "android" ? "10.0.2.2" : "localhost";
  const [listaLugares, setListaLugares] = useState<ListaLugares>([])
  const router = useRouter()
  const { width } = useWindowDimensions()
  const tamanoCelda = width / 4

  function guardarListaLugares() {
    const url = `http://${IP_FAKEAPI}:3000/lugares`
    axios.get<ListaLugares>(url)
      .then((c) => setListaLugares(c.data))
      .catch((err) => Alert.alert('Error', err.message))
  }

  function comenzarJuego(nombre: string, ciudad: string, pais: string) {
    router.push({ pathname: '/quiz/Pregunta', params: { nombre, ciudad, pais } })
  }

  useEffect(() => {
    guardarListaLugares()
  }, [])

  return (
    <FlatList
      data={listaLugares}
      numColumns={4}
      keyExtractor={(item) => item.nombre}
      renderItem={({ item }) => (
        <Pressable onPress={() => comenzarJuego(item.nombre, item.ciudad, item.pais)}>
          <Image
            source={{ uri: item.foto }}
            style={{ width: tamanoCelda, height: tamanoCelda }}
            onError={(e) => console.log(item.nombre, e.nativeEvent.error)}
          />
        </Pressable>
      )}
    />
  )
}

const styles = StyleSheet.create({})
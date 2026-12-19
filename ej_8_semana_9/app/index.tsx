import TarjetaLugar from '@/components/TarjetaLugar'
import { ListaLugares } from '@/model/Lugar'
import { cargarLugares } from '@/service/LugarService'
import { GlobalStyles } from '@/styles/GlobalStyles'
import { Link, useRouter } from 'expo-router'
import { useEffect, useState } from 'react'
import { Alert, FlatList, StyleSheet, View } from 'react-native'
import { IconButton, Text } from 'react-native-paper'
export default function index() {
  const [listaLugares, setListaLugares] = useState<ListaLugares>([])
  function inicializarListaLugares() {
    cargarLugares()
      .then((lista) => setListaLugares(lista))
      .catch((err) => Alert.alert(err.message))
  }
  useEffect(inicializarListaLugares, [])
  const router = useRouter()
  function navEditorLugar() {
    router.push("/EditorLugar")
  }

  return (
    <View style={GlobalStyles.contenedor}>
      <Text variant="titleLarge" style={GlobalStyles.titulo}>Lugares del mundo</Text>
      <FlatList
        data={listaLugares}
        keyExtractor={item => item.id}
        renderItem={({ item }) => <Link href={`/DetalleLugar/${item.id}`} style={{ marginBottom: 12 }} >
          <TarjetaLugar lugar={item}></TarjetaLugar>
        </Link>
        }
      >
      </FlatList>
      <IconButton style={styles.estiloIconBoton}
        icon={"plus"}
        iconColor="white"
        containerColor="#2196f3"
        size={32} onPress={navEditorLugar}></IconButton>
    </View>
  )
}

const styles = StyleSheet.create({
  estiloIconBoton: {
    position: "absolute",
    backgroundColor: "#2196f3",
    bottom: 20,
    right: 20,

  }
})
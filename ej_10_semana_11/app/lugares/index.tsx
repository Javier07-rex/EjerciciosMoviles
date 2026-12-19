import TarjetaLugar from '@/components/TarjetaLugar'
import { ListaLugares } from '@/model/Lugar'
import { cargarLugares } from '@/service/LugarService'
import { GlobalStyles } from '@/styles/GlobalStyles'
import { Link, Stack, useRouter } from 'expo-router'
import { useEffect, useState } from 'react'
import { Alert, FlatList, StyleSheet, View } from 'react-native'
import { IconButton } from 'react-native-paper'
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
    router.push("/lugares/EditorLugar")
  }

  return (
    <Stack.Screen options={{headerRight:()=><IconButton icon={"plus"} iconColor="white" size={24}  onPress={navEditorLugar}></IconButton>}}>
      <View style={GlobalStyles.contenedor}>
        <FlatList
          data={listaLugares}
          keyExtractor={item => item.id}
          renderItem={({ item }) => <Link href={`/lugares/DetalleLugar/${item.id}`} style={{ marginBottom: 12 }} >
            <TarjetaLugar lugar={item}></TarjetaLugar>
          </Link>
          }
        >
        </FlatList>
      </View>
    </Stack.Screen>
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
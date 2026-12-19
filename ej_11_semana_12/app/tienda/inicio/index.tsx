
import AnuncioNavidad from '@/components/AnuncioNavidad'
import ProductoCard from '@/components/ProductoCard'
import { ListaProductoSkeleton } from '@/components/ProductoSkeleton'
import { useTema } from '@/hooks/useTema'
import { Producto, Productos } from '@/model/Producto'
import { consultarDestacados } from '@/repository/ProductosRepository'
import { useRouter } from 'expo-router'
import { useEffect, useState } from 'react'
import { Alert, FlatList, StyleSheet, View } from 'react-native'
import { Button, Searchbar, Text } from 'react-native-paper'

export default function index() {
  const router = useRouter()

  const tema = useTema()
  const [texto, setTexto] = useState("")
  const [destacados, setDestacados] = useState<Productos | undefined>(undefined)
  function accionCargarDestacados() {
    consultarDestacados()
      .then((productos) => {
        setDestacados(productos)
      })
      .catch((err) => Alert.alert('Error', err.message))
  }
  useEffect(() => {
    accionCargarDestacados()
  }, [])
  function accionVerDetalle(producto: Producto) {
    router.push(`/tienda/inicio/detalle/${producto.id}`)
  }
  function accionBuscar() {
  if (texto.trim() === "") {
    Alert.alert("Error", "Escribe el nombre de un producto")
    return
  }
  router.push(`/tienda/inicio/resultados/${encodeURIComponent(texto.trim())}`)
}
  return (
    <View style={{
      flex: 1,
      backgroundColor: tema.colors.background,
      gap: 8,
      margin: 12
    }}>
      <View style={{flexDirection:"row", alignItems:"center", gap:8}} >
        <Searchbar value={texto} onChangeText={setTexto} placeholder={"¿Qué estás buscando?"} style={{flex:1,borderRadius:24}}/>
        <Button mode="contained" onPress={accionBuscar} >Buscar</Button>  
      </View>
      <AnuncioNavidad />
      <Text variant="headlineSmall" style={{ marginHorizontal: 12, marginVertical: 8 }}>Productos Destacados</Text>
      {destacados === undefined ?
        <ListaProductoSkeleton /> :
        <FlatList
          data={destacados}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => <ProductoCard producto={item} onPress={()=>accionVerDetalle(item)}/>}
        >
        </FlatList>
      }
    </View>
  )
}

const styles = StyleSheet.create({})
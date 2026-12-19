import ProductoCard from '@/components/ProductoCard'
import { useTema } from '@/hooks/useTema'
import { Producto, Productos } from '@/model/Producto'
import { consultarPorNombre } from '@/service/ProductosService'
import { Stack, useLocalSearchParams, useRouter } from 'expo-router'
import { useEffect, useState } from 'react'
import { Alert, FlatList, StyleSheet, View } from 'react-native'
import { ActivityIndicator, Icon, Text } from 'react-native-paper'

export default function resultados() {
  const tema = useTema()
  const [productos, setProductos] = useState<Productos | undefined>(undefined)
  const router = useRouter()
  const { nombre } = useLocalSearchParams<{ nombre: string }>()
  function accionCargarProductos() {
    consultarPorNombre(nombre)
      .then((producto) => setProductos(producto))
      .catch((err) => Alert.alert("Error", err.message))
  }
  function accionVerDetalle(producto: Producto) {
    router.push(`/tienda/inicio/detalle/${producto.id}`)
  }
  useEffect(() => {
    accionCargarProductos()
  },
    [])
  return (
     productos === undefined ?
      <View style={{ flex: 1, backgroundColor: tema.colors.background }}>
        <ActivityIndicator size={'large'} color={tema.colors.primary} />
      </View>
      : <View>
        <Stack.Screen options={{ title: `Resultados de "${nombre}"` }} ></Stack.Screen>
        <FlatList
          data={productos}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => <ProductoCard producto={item} onPress={() => accionVerDetalle(item)}></ProductoCard>}
          contentContainerStyle={{flexGrow:1}}
          ListEmptyComponent={<View style={{alignItems:"center"}}>
            <Icon size={64} source={"magnify-close"}></Icon>
            <Text variant={"titleMedium"}>No se encontraron productos</Text>
          </View>}
        />
      </View>
  )
}

const styles = StyleSheet.create({})
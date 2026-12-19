import { useTema } from '@/hooks/useTema'
import { ProductoCompleto } from '@/model/Producto'
import { useCarrito } from '@/store/CarritoStore'
import { useState } from 'react'
import { Alert, FlatList, Image, ScrollView, View } from 'react-native'
import { Button, SegmentedButtons } from 'react-native-paper'
import CabeceraProducto from './CabeceraProducto'
import OpinionCard from './OpinionCard'
import TablaCaracteristicas from './TablaCaracteristicas'

type DetalleProducto = {
  producto: ProductoCompleto
}
type PestañaActiva = "caracteristicas" | "opiniones"

export default function DetalleProducto({ producto }: DetalleProducto) {
  const tema = useTema()
  const carrito = useCarrito()
  const [pestañaActiva, setPestañaActiva] = useState<PestañaActiva>("caracteristicas")

  const botones = [
    {
      value: 'caracteristicas',
      label: 'Características',
      icon: 'format-list-bulleted',
    },
    {
      value: 'opiniones',
      label: `Opiniones (${producto.totalOpiniones})`,
      icon: 'comment-text-multiple-outline',
    },
  ]

  function accionAñadirProducto() {
    const { caracteristicas, opiniones, ...productoBase } = producto
    carrito.addProducto(productoBase)
    Alert.alert("Producto añadido al carrito")
  }

  return (
    <View style={{ flex: 1, backgroundColor: tema.colors.background }}>
      <ScrollView style={{ flex: 1 }}>
        <Image source={{ uri: producto.foto }} style={{ width: "100%", height: 250 }} resizeMode="contain" />
        <View style={{ padding: 16 }}>
          <CabeceraProducto producto={producto} />
          <SegmentedButtons
            value={pestañaActiva}
            onValueChange={(valor) => setPestañaActiva(valor as PestañaActiva)}
            style={{ marginTop: 8 }}
            buttons={botones}
          />
          {pestañaActiva === "caracteristicas" ? (
            <TablaCaracteristicas caracteristicas={producto.caracteristicas} />
          ) : (
            <FlatList
              data={producto.opiniones}
              scrollEnabled={false}
              style={{ marginTop: 10 }}
              keyExtractor={(item) => item.id}
              renderItem={({ item }) => <OpinionCard opinion={item} />}
            />
          )}
        </View>
      </ScrollView>
      <Button mode="contained" style={{ margin: 16 }} icon="cart-plus" onPress={accionAñadirProducto}>
        Añadir
      </Button>
    </View>
  )
}
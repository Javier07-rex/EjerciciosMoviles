import CabeceraCarrito from '@/components/CabeceraCarrito'
import ProductoItem from '@/components/ProductoItem'
import { useTema } from '@/hooks/useTema'
import { Producto } from '@/model/Producto'
import { useCarrito } from '@/store/CarritoStore'
import { useRouter } from 'expo-router'
import { FlatList, StyleSheet, View } from 'react-native'
import { Icon } from 'react-native-paper'

export default function index() {
  const carrito = useCarrito()
  const tema = useTema()
  const router = useRouter()
  function accionVerDetalle(producto:Producto){
    router.push(`/tienda/carrito/detalle/${producto.id}`)
  }
  return (
    <View style={{backgroundColor:tema.colors.background}}>
      <CabeceraCarrito total={carrito.getPrecioCarrito()}></CabeceraCarrito>
      {carrito.carrito.productos === undefined?
      <Icon size={64} source={"cart-off"}></Icon>:
      <FlatList
      data={carrito.carrito.productos}
      keyExtractor={(item)=>item.id}
      renderItem={({item})=> <ProductoItem producto={item} botonQuitarPulsado={()=>carrito.borrarProducto(item.id)} botonDetallePulsado={accionVerDetalle}></ProductoItem>}
      />}
    </View>
  )
}

const styles = StyleSheet.create({})
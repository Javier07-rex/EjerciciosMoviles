import DetalleProducto from '@/components/DetalleProducto'
import DetalleProductoSkeleton from '@/components/DetalleProductoSkeleton'
import { useTema } from '@/hooks/useTema'
import { ProductoCompleto } from '@/model/Producto'
import { consultarProductoCompleto } from '@/service/ProductosService'
import { useLocalSearchParams } from 'expo-router'
import { useEffect, useState } from 'react'
import { Alert, StyleSheet, View } from 'react-native'

export default function detalle() {
  const tema = useTema()
  const {id} = useLocalSearchParams<{id:string}>()
  const [producto, setProducto] = useState<ProductoCompleto | undefined>(undefined)
  
  function accionCargarProducto(){
    consultarProductoCompleto(id)
    .then((producto)=> setProducto(producto))
    .catch((err)=> Alert.alert('Erro', err.message))
  }
  useEffect(()=>{
    accionCargarProducto()
  },[])
  return (
    <View style={{flex:1, backgroundColor:tema.colors.background}}>
      {producto === undefined? 
      <DetalleProductoSkeleton />
      :
      <DetalleProducto producto={producto}></DetalleProducto>
      }
    </View>
  )
}

const styles = StyleSheet.create({})
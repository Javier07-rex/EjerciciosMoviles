import { ColorValue, FlatList, ImageSourcePropType, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import ImagenRotulada from './ImagenRotulada'

type GaleriaRutas = {
    fotos:Record<string,ImageSourcePropType>
    color:ColorValue

}

export default function GaleriaRutas({fotos,color}:GaleriaRutas) {
    const listaLugares:string[] = Object.keys(fotos)
  return (
    <View >
      <FlatList 
      data={listaLugares} 
      keyExtractor={(item)=> item}
      renderItem={({item}) => <ImagenRotulada foto={fotos[item]} texto={item} color={color}></ImagenRotulada>} 
      scrollEnabled={false}
      ></FlatList>
    </View>
  )
}

const styles = StyleSheet.create({})
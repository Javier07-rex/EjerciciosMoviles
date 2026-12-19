import { FlatList, ImageSourcePropType, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import FotoAlojamiento from './FotoAlojamiento'

type GaleriaAlojamientos = {
    fotos:Array<ImageSourcePropType>
}

export default function GaleriaAlojamientos({fotos}:GaleriaAlojamientos) {
  return (
    <FlatList
      data={fotos}
      keyExtractor={(item, index) => index.toString()}
      renderItem={({ item }) => <FotoAlojamiento foto={item} />}
      numColumns={2}
      scrollEnabled={false}
    />
  )
}

const styles = StyleSheet.create({})
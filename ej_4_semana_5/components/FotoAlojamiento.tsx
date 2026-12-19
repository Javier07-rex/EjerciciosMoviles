import { Image, ImageSourcePropType, StyleSheet, Text, View } from 'react-native'
import React from 'react'

type FotoAlojamiento = {
    foto:ImageSourcePropType
}

export default function FotoAlojamiento({foto}:FotoAlojamiento) {
  return (
    <Image source={foto} style={{width:"50%",margin:5, aspectRatio:1}}></Image>
  )
}

const styles = StyleSheet.create({})
import { Image, ImageSourcePropType, StyleSheet, Text, View } from 'react-native'
import React from 'react'
type FotoGaleria = {
    foto: ImageSourcePropType
}

export default function FotoGaleria({ foto }: FotoGaleria) {
    return (
        <Image source={foto} style={styles.imagen}></Image>
    )
}

const styles = StyleSheet.create({
    imagen: {
        width: 250,
        height: 300,
        marginRight: 10,
        borderRadius: 10
    }
})
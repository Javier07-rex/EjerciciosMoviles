import { FlatList, ImageSourcePropType, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import FotoGaleria from './FotoGaleria'

type GaleriaFotos = {
    fotos: Array<ImageSourcePropType>
}

export default function GaleriaFotos({ fotos }: GaleriaFotos) {
    return (
        <View style={{ height: 300 }}>
            <FlatList
                data={fotos}
                horizontal={true}
                keyExtractor={(item, index) => index.toString()}
                renderItem={({ item }) => <FotoGaleria foto={item}  />}
            ></FlatList>
        </View>
    )
}

const styles = StyleSheet.create({})
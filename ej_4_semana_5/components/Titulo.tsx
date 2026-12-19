import { ColorValue, StyleSheet, Text, View } from 'react-native'
import React from 'react'
type Titulo = {
    texto: string,
    color: ColorValue,
}

export default function Titulo({ texto, color }: Titulo) {
    return (
        <Text style={
            {
                color: color,
                fontSize: 24,
                fontWeight: "bold",
                marginVertical: 20
            }
        }>{texto}</Text>
    )
}

const styles = StyleSheet.create({})
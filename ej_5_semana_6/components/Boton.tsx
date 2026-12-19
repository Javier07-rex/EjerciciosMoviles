import { Pressable, StyleSheet, Text, View } from 'react-native'
import React from 'react'

type Boton = {
    texto:string,
    onPress:() =>void;
}

export default function Boton({texto,onPress}:Boton) {
  return (
    <Pressable 
    style={({ pressed }) =>  [styles.boton, pressed && styles.botonPulsado]}
    onPress={onPress}>
        <Text style={styles.textoBoton}>{texto}</Text>
    </Pressable>
  )
}

const styles = StyleSheet.create({
    boton:{
        width:"100%",
        backgroundColor:"#007aff",
        paddingVertical:14,
        borderRadius:10,
    },
    botonPulsado:{
        backgroundColor:"#005bbb"
    },
    textoBoton:{
        color:"#FFFF",
        fontSize:18,
        fontWeight:600,
        alignItems:"center"
    }
})
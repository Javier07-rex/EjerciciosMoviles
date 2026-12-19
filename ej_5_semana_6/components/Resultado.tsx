import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { getNivel } from '../service/NivelImcService';
import CajaImc from './CajaImc';

type Resultado ={
    imc:number;
}

export default function Resultado({imc}:Resultado) {
    let nivel = getNivel(imc)
  return (
    <View style={styles.contenedor}>
      <Text style={styles.textoTitulo}>{nivel.categoria} ({imc.toFixed(1)})</Text>
      <Text style={styles.textoConsejo}>{nivel.consejo}</Text>
       <CajaImc idDestacado={nivel.id} />
    </View>
  )
}

const styles = StyleSheet.create({
    contenedor:{
        flexDirection:"column-reverse",
        backgroundColor:"white"
    },
    textoTitulo:{
        fontSize:24,
        fontWeight:700,
        color:"#2c3e50",
        marginBottom:12,
        alignContent:"center",
    },
    textoConsejo:{
        fontSize:16,
        color:"#34495e",
        justifyContent:"center",
        marginBottom:16
    }
})
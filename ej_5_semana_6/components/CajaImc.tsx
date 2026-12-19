import { FlatList, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import VisorNivel from './VisorNivel';
import { NIVELES_IMC } from '../service/NivelImcService';

type CajaImc ={
    idDestacado:number;
}

export default function CajaImc({idDestacado}:CajaImc) {
  return (
    <FlatList
    data={NIVELES_IMC}
      keyExtractor={nivel => nivel.id.toString()}
      renderItem={({ item }) => (
        <VisorNivel nivel={item} seleccionado={item.id === idDestacado} />
      )}
      showsVerticalScrollIndicator={false}
      showsHorizontalScrollIndicator={false}></FlatList>
  )
}

const styles = StyleSheet.create({})
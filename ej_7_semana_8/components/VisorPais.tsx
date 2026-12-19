import { Image, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { Pais } from '../model/Pais'

export type VisorPaisProps = {
    pais: Pais
}

export default function VisorPais({ pais }: VisorPaisProps) {
    return (
        <View style={styles.contenedor}>
            <View style={styles.contenedorView}>
                <Image
                    source={{ uri: `https://flagsapi.com/${pais.country_id}/flat/64.png` }}
                    style={{ width: 64, height: 48 }}
                />
            </View>
            <View>
                <Text style={styles.contenedorPais}>{pais.nombre}</Text>
                <Text style={styles.contenedorProbabilidad}>{(pais.probability * 100).toFixed(0)} %</Text>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    contenedor: {
        flexDirection: "row",
        padding: 12,
        marginHorizontal: 16,
        marginVertical: 6,
        borderRadius: 10,
        backgroundColor: "white"
    },
    contenedorView: {
        width: 64,
        height: 48,
        backgroundColor: "#EEE",
        borderRadius: 4,
        marginRight: 12
    },
    contenedorPais: {
        fontSize: 16,
        fontWeight: 600,
        color: "#333"
    },
    contenedorProbabilidad: {
        fontSize: 14,
        color: "#555",
        marginTop: 2,
    }
})
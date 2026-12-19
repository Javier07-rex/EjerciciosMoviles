import { Button, Pressable, StyleSheet, Text, TextInput, View } from 'react-native'
import React, { useState } from 'react'

export type ConsultadorNombreProps = {
    onConsultar: (nombre: string) => void,
    bloqueado:boolean
}

export default function ConsultadorNombre({ onConsultar,bloqueado }: ConsultadorNombreProps) {
    const [nombre, setNombre] = useState("")

    return (
        <View style={styles.contenedor}>
            <TextInput placeholder="Introduce tu nombre" value={nombre} onChangeText={setNombre} readOnly={bloqueado} style={[{ flex: 1, backgroundColor: "white", paddingHorizontal: 16, paddingVertical: 12, borderRadius: 8, borderColor: "#d1d5db", borderWidth: 1, fontSize: 16, color: "#111827" }, bloqueado && styles.bloqueado]}></TextInput>
            <Pressable  style={({ pressed }) => [styles.boton, pressed && styles.botonPulsado]} onPress={() => onConsultar(nombre)} ><Text style={styles.textoBoton}>Consultar</Text></Pressable>
            
        </View>
    )
}

const styles = StyleSheet.create({
    contenedor: {
        padding: 20,
        flexDirection: "row",
        gap: 20
    },
    boton: {
        backgroundColor: "#2563eb",
        paddingVertical: 14,
        paddingHorizontal: 32,
        borderRadius: 8
    },
    botonPulsado: {
        backgroundColor: "#1e40af",
        opacity: 0.85
    },
    textoBoton: {
        color: "white",
        fontSize: 16,
        fontWeight: 600,

    },
    bloqueado: {
    opacity: 0.4
    },
})
import { Alert, Image, Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native'
import React from 'react'
import { Picker } from '@react-native-picker/picker'
import BouncyCheckbox from "react-native-bouncy-checkbox";
import { MaterialIcons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';

function mostrarAlerta() {
  Alert.alert(
    "Ventana de alerta",
    "FAB Pulsado",
    [
      { text: "Cancelar", style: "cancel" },
      { text: "Aceptar", onPress: () => console.log("Has pulsado el FAB") }
    ],

  )
}

export default function App() {
  return (
    <SafeAreaView>
      <ScrollView>
        <View>
          <Image source={require("./assets/register_now.png")} style={styles.contenedorPrincipal} />
          <View style={styles.contenedorSecundario}>
            <View style={styles.contenedorFormulario}>
              <TextInput placeholder='Introduce tu nombre' maxLength={100}></TextInput>
              <TextInput style={styles.cuadroTexto} placeholder='Apellidos' maxLength={100}></TextInput>
              <TextInput style={styles.cuadroTexto} placeholder='Teléfono' maxLength={9} keyboardType='numeric'></TextInput>
              <TextInput style={styles.cuadroTexto} placeholder='Correo Electrónico'></TextInput>
              <TextInput style={styles.cuadroTexto} placeholder='Contraseña' maxLength={12} secureTextEntry ></TextInput>
              <TextInput style={[styles.cuadroTexto, styles.cuadroTexto2]} placeholder='Observaciones' maxLength={100}></TextInput>
              <View>
                <Picker style={[styles.contenedorPicker, styles.colorGris]}>
                  <Picker.Item label='-- Nivel de estudios --' value={"ne"} />
                  <Picker.Item label='Secundaria' value={"eso"} />
                  <Picker.Item label='Bachillerato' value={"bh"} />
                  <Picker.Item label='Ciclo de FP' value={"fp"} />
                  <Picker.Item label='Universidad' value={"uni"} />
                  <Picker.Item label='Sin estudios' value={"nada"} />
                </Picker>
                <Text style={styles.colorGris}>
                  Pulsando el siguiente botón, el usuario se hace responsable de hacer un uso correcto del portal, sin subir contenidos que supongan un incumplimiento de las leyes de protección de datos ni de la propiedad intelectual.</Text>
                <BouncyCheckbox
                  size={16}
                  fillColor='red'
                  unFillColor='white'
                  text='He leído y acepto los términos'
                  textStyle={{ textDecorationLine: 'none' }}
                />
                <Pressable style={({ pressed }) => pressed ? styles.estiloBotonPulsado : styles.estiloBoton} onPress={() => console.log("Botón pulsado")}>
                  <Text style={styles.textoBoton}>Registrar</Text>
                </Pressable>
                <Text style={styles.colorGris} >
                  Al pulsar el botón sus datos personales serán proporcionados a nuestro proveedor de publicidad, que insertará anuncios de su interés durane el uso de la aplicación. Para dejar de ver anuncios, deberá adquirir la verión de pado de la app en la {Platform.OS === 'android' ? 'Play Store' : 'Apple Store'}
                </Text>
              </View>
            </View>
          </View>
        </View>
      </ScrollView>
      <Pressable style={({ pressed }) => pressed ? [styles.fab, { backgroundColor: "orange" }] : [styles.fab, { backgroundColor: "#cc7000" }]} onPress={mostrarAlerta} ><MaterialIcons name='share' style={styles.textFab}></MaterialIcons></Pressable>
    </SafeAreaView>

  )
}

const styles = StyleSheet.create({
  contenedorPrincipal: {
    width: "100%",
    height: 200,
  },
  contenedorSecundario: {
    backgroundColor: "#f5f3f3ff",
    width: "100%",
    padding: 12
  },
  contenedorFormulario: {
    backgroundColor: "white",
    padding: 20,
    gap: 12
  },
  cuadroTexto: {
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderColor: "#e7e5e5ff",
    borderWidth: 1,
    borderRadius: 8
  },
  cuadroTexto2: {
    height: 100
  },
  contenedorPicker: {
    borderColor: "#e7e5e5ff",
    borderWidth: 1,
    borderRadius: 8
  },
  colorGris: {
    color: "#8c8c8c"
  },
  estiloBoton: {
    marginTop: 24,
    paddingVertical: 16,
    width: 150,
    backgroundColor: "#e45151ff",
    borderRadius: 25
  },
  textoBoton: {
    color: "white",
    fontWeight: "bold",
    textAlign: "center"
  },
  estiloBotonPulsado: {
    marginTop: 24,
    paddingVertical: 16,
    width: 150,
    backgroundColor: "#c13b3b",
    borderRadius: 25
  },
  fab: {
    position: "absolute",
    bottom: 40,
    right: 30,
    borderRadius: "50%",
    width: 56,
    height: 56
  },
  textFab: {
    color: "white",
    fontSize: 24,
    margin: "auto"
  }
})
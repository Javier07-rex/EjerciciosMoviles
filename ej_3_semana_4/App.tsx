import { Image, ScrollView, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { MaterialIcons } from '@expo/vector-icons'
import { useFonts } from 'expo-font'

export default function App() {
  useFonts({
    "Feast": require("./assets/Feast.ttf")
  })
  return (
    <View style={{ flex: 1 }}>
      <View style={styles.toolbar}>
        <View style={styles.fila}>
          <MaterialIcons name={"menu"} size={24} style={{ color: "white" }} />
          <Text style={{ fontFamily: "Feast", fontSize: 45, color: "white" }}>DEPORTES</Text>
          <MaterialIcons name={"person"} size={24} style={{ color: "white" }} />
        </View>

        <View>
          <ScrollView horizontal={true} contentContainerStyle={{ gap: 10 }} >
            <Text style={styles.botonRedondeado}>Fútbol</Text>
            <Text style={styles.botonRedondeado}>Baloncesto</Text>
            <Text style={styles.botonRedondeado}>Tenis</Text>
            <Text style={styles.botonRedondeado}>Fórmula 1</Text>
            <Text style={styles.botonRedondeado}>NBA</Text>
            <Text style={styles.botonRedondeado}>Otros deportes</Text>
          </ScrollView>
        </View>
      </View>
      <ScrollView>
      <View style={{ flex: 1 }}>
        <View>
          <Image style={{ width: "100%", height: 230 }} source={require("./assets/partido1.jpg")}></Image>
        </View>
        <View style={styles.contenedor1}>
          <View style={{ flex: 1, backgroundColor: "#f2f2f2", padding: 10, alignItems: "center" }}>
            <Image style={{ width: 48, height: 48, }} source={require("./assets/granada.png")} resizeMode="contain" />
            <Text style={{ color: "#adadad", fontWeight: "bold", fontSize: 14 }}>Granada CF</Text>
          </View>
          <View style={{ flex: 1, backgroundColor: "#363434" }}>
            <View style={{ padding: 10, flexDirection: "row" }}>
              <Text style={[styles.contenedorGris, { borderRightColor: "white", borderRightWidth: 1, }]}>2</Text>
              <Text style={styles.contenedorGris}>0</Text>
            </View>
            <View style={{ padding: 5 }}>
              <Text style={{ color: "white", fontWeight: "bold", textAlign: "center" }}>
                FINALIZADO
              </Text>
            </View>
          </View>
          <View style={{ flex: 1, backgroundColor: "#f2f2f2", padding: 10, alignItems: "center" }}>
            <Image style={{ width: 48, height: 48 }} source={require("./assets/deportivo.png")} resizeMode="contain" />
            <Text style={{ color: "#adadad", fontWeight: "bold", fontSize: 14 }}>Deportivo</Text></View>
        </View>
        <Text style={{ fontWeight: "bold", fontSize: 25, padding: 10 }}>
          El Granada vuelve a los puestos de ascenso
        </Text>
        <View>
          <Image style={{ width: "100%", height: 230 }} source={require("./assets/partido2.jpg")}></Image>
        </View>
        <View style={styles.contenedor1}>
          <View style={{ flex: 1, backgroundColor: "#f2f2f2", padding: 10, alignItems: "center" }}>
            <Image style={{ width: 48, height: 48, }} source={require("./assets/sevilla.png")} resizeMode="contain" />
            <Text style={{ color: "#adadad", fontWeight: "bold", fontSize: 14 }}>Sevilla</Text>
          </View>
          <View style={{ flex: 1, backgroundColor: "#e21818" }}>
            <View style={{ padding: 10, flexDirection: "row" }}>
              <Text style={[styles.contenedorGris, { borderRightColor: "white", borderRightWidth: 1, }]}>0</Text>
              <Text style={styles.contenedorGris}>0</Text>
            </View>
            <View style={{ padding: 5 }}>
              <Text style={{ color: "white", fontWeight: "bold", textAlign: "center", backgroundColor:"#CE0000", padding:2}}>
                EN JUEGO
              </Text>
            </View>
          </View>
          <View style={{ flex: 1, backgroundColor: "#f2f2f2", padding: 10, alignItems: "center" }}>
            <Image style={{ width: 48, height: 48 }} source={require("./assets/betis.png")} resizeMode="contain" />
            <Text style={{ color: "#adadad", fontWeight: "bold", fontSize: 14 }}>Betis</Text></View>
        </View>
        <Text style={{ fontWeight: "bold", fontSize: 25, padding: 10 }}>
          Sin goles en el derbi sevillano
        </Text>
        <View>
          <Image style={{ width: "100%", height: 230 }} source={require("./assets/partido3.jpg")}></Image>
        </View>
        <View style={styles.contenedor1}>
          <View style={{ flex: 1, backgroundColor: "#f2f2f2", padding: 10, alignItems: "center" }}>
            <Image style={{ width: 48, height: 48, }} source={require("./assets/valladolid.png")} resizeMode="contain" />
            <Text style={{ color: "#adadad", fontWeight: "bold", fontSize: 14 }}>Valladolid</Text>
          </View>
          <View style={{ flex: 1, backgroundColor: "#e21818" }}>
            <View style={{ padding: 10, flexDirection: "row" }}>
              <Text style={[styles.contenedorGris, { borderRightColor: "white", borderRightWidth: 1, }]}>5</Text>
              <Text style={styles.contenedorGris}>4</Text>
            </View>
            <View style={{ padding: 5 }}>
              <Text style={{ color: "white", fontWeight: "bold", textAlign: "center", backgroundColor:"#CE0000", padding:2}}>
                EN JUEGO
              </Text>
            </View>
          </View>
          <View style={{ flex: 1, backgroundColor: "#f2f2f2", padding: 10, alignItems: "center" }}>
            <Image style={{ width: 48, height: 48 }} source={require("./assets/getafe.png")} resizeMode="contain" />
            <Text style={{ color: "#adadad", fontWeight: "bold", fontSize: 14 }}>Getafe</Text></View>
        </View>
        <Text style={{ fontWeight: "bold", fontSize: 25, padding: 10 }}>
          Partidazo con muchos goles en Pucela
        </Text>
      </View>
      </ScrollView>

    </View>
  )
}

const styles = StyleSheet.create({
  toolbar: {
    backgroundColor: '#e21818',
    paddingHorizontal: 20,
    paddingBottom: 10,
    paddingTop: 40,
    gap: 10
  },
  fila: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  botonRedondeado: {
    borderColor: "white",
    borderWidth: 1,
    color: "white",
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 20,
    marginRight: 10,

  },
  contenedor1: {
    flexDirection: "row",
  },
  contenedorGris: {
    width: "50%",
    textAlign: "center",
    color: "white",
    fontWeight: "bold",
    fontSize: 32,
  }
})
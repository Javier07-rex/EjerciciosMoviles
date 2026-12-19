import { ImageSourcePropType, ScrollView, StyleSheet, useColorScheme, View } from 'react-native'
import React from 'react'
import { TEMA_CLARO } from './themes/TemaClaro';
import { TEMA_OSCURO } from './themes/TemaOscuro';
import Cabecera from './components/Cabecera';
import Titulo from './components/Titulo';
import FotoGaleria from './components/FotoGaleria';
import GaleriaFotos from './components/GaleriaFotos';
import GaleriaRutas from './components/GaleriaRutas';
import GaleriaAlojamientos from './components/GaleriaAlojamientos';

export default function App() {
  
  const LISTA_ACTIVIDADES:ImageSourcePropType[] = [
    require("./assets/actividad1.jpg"),
    require("./assets/actividad2.jpg"),
    require("./assets/actividad3.jpg"),
    require("./assets/actividad4.jpg"),
    require("./assets/actividad5.jpg")
  ]
  const RUTAS:Record<string,ImageSourcePropType> = {
    "Albaicin": require("./assets/mejores1.jpg"),
    "Sacromonte": require("./assets/mejores2.jpg"),
    "El Centro": require("./assets/mejores3.jpg"),

  }
  const LISTA_ALOJAMIENTOS:ImageSourcePropType[] = [
    require("./assets/alojamiento1.jpg"),
    require("./assets/alojamiento2.jpg"),
    require("./assets/alojamiento3.jpg"),
    require("./assets/alojamiento4.jpg"),
  ]

  const color = useColorScheme();
  const temaActivo = color === "light"?  TEMA_CLARO : TEMA_OSCURO;
  
  return (
    <ScrollView>
    <View style={{flex:1, backgroundColor:temaActivo.colorFondo}}>
      <Cabecera tema={color}/>
      <View style={styles.contenedorSecundario}>
        <Titulo color={temaActivo.colorTitulo} texto="Qué hacer en Granada"></Titulo>
        <GaleriaFotos fotos={LISTA_ACTIVIDADES}></GaleriaFotos>
        <Titulo color={temaActivo.colorTitulo} texto="Las mejores rutas"></Titulo>
        <GaleriaRutas fotos={RUTAS} color={temaActivo.colorTextoFondo} ></GaleriaRutas>
        <Titulo color={temaActivo.colorTitulo} texto="Los mejores alojamientos"></Titulo>
        <GaleriaAlojamientos fotos={LISTA_ALOJAMIENTOS}></GaleriaAlojamientos>
      </View>
    </View>
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  contenedorSecundario:{
    flex:1,
    padding:15
  }
})
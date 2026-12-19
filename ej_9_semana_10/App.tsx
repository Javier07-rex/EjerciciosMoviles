import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { MD3Theme, PaperProvider } from 'react-native-paper';
import AppRadio from './components/AppRadio';
import { temaClaro } from './themes/TemaClaro';
import { temaOscuro } from './themes/TemaOscuro';

export default function App() {
  const [tema, setTema] = useState<MD3Theme | undefined>(undefined);

  async function cargarTemaInicial() {
    const valorTema = await AsyncStorage.getItem('tema');
    if (valorTema === null || valorTema === 'claro') {
      setTema(temaClaro);
    } else if (valorTema === 'oscuro') {
      setTema(temaOscuro);
    }
  }

  useEffect(() => {
    cargarTemaInicial();
  }, []);

  if (tema === undefined) {
    return <View />;
  }

  return (
    <PaperProvider theme={tema}>
      <View
        style={[styles.container, { backgroundColor: tema.colors.background }]}
      >
        <AppRadio tema={tema} setTema={setTema} />
      </View>
    </PaperProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

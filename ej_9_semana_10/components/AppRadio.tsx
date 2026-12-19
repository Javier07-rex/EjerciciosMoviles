import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { useCallback, useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  FlatList,
  Modal,
  StyleSheet,
  View,
} from 'react-native';
import {
  IconButton,
  MD3Theme,
  Searchbar,
  Switch,
  Text,
  useTheme,
} from 'react-native-paper';
import { Emisora, Emisoras } from '../model/Types';
import { consultarEmisoras } from '../repository/RadioRepository';
import { temaClaro } from '../themes/TemaClaro';
import { temaOscuro } from '../themes/TemaOscuro';

import Reproductor from './Reproductor';
import EmisoraCard from './EmisoraCard';

type AppRadioProps = {
  tema: MD3Theme;
  setTema: React.Dispatch<React.SetStateAction<MD3Theme | undefined>>;
};

export default function AppRadio({ tema, setTema }: AppRadioProps) {
  const theme = useTheme();
  const [emisora, setEmisora] = useState<Emisora | undefined>(undefined);
  const [busqueda, setBusqueda] = useState<string>('');
  const [listaEmisoras, setListaEmisoras] = useState<Emisoras>([]);
  const [temaOscuroActivado, setTemaOscuroActivado] = useState<boolean>(
    tema === temaOscuro
  );
  const [offset, setOffset] = useState<number>(0);
  const [cargando, setCargando] = useState<boolean>(false);

  async function cambiarTema() {
    if (temaOscuroActivado) {
      setTema(temaOscuro);
      await AsyncStorage.setItem('tema', 'oscuro');
    } else {
      setTema(temaClaro);
      await AsyncStorage.setItem('tema', 'claro');
    }
  }

  useEffect(() => {
    cambiarTema();
  }, [temaOscuroActivado]);

  function accionConsultarEmisoras() {
    if (cargando) return;
    setCargando(true);
    consultarEmisoras(busqueda, offset, 10)
      .then((nuevasEmisoras) => {
        setCargando(false);
        setListaEmisoras((prev) => [...prev, ...nuevasEmisoras]);
        setOffset((prev) => prev + 10);
      })
      .catch((err) => {
        setCargando(false);
        Alert.alert('Error', err.message);
      });
  }

  function buscarEmisoras() {
    setListaEmisoras([]);
    setOffset(0);
    setCargando(true);
    consultarEmisoras(busqueda, 0, 10)
      .then((nuevasEmisoras) => {
        setCargando(false);
        setListaEmisoras(nuevasEmisoras);
        setOffset(10);
      })
      .catch((err) => {
        setCargando(false);
        Alert.alert('Error', err.message);
      });
  }

  const renderItem = useCallback(
    ({ item }: { item: Emisora }) => (
      <EmisoraCard emisora={item} setEmisora={setEmisora} />
    ),
    [emisora]
  );

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: theme.colors.background },
      ]}
    >
      <Text variant="titleLarge" style={styles.titulo}>
        Radios del Mundo
      </Text>

      <Searchbar
        placeholder="Buscar emisora..."
        value={busqueda}
        onChangeText={setBusqueda}
        onSubmitEditing={buscarEmisoras}
        onIconPress={buscarEmisoras}
        style={styles.searchbar}
      />

      <FlatList
        data={listaEmisoras}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        onEndReached={accionConsultarEmisoras}
        onEndReachedThreshold={0.5}
        initialNumToRender={10}
        maxToRenderPerBatch={10}
        ListFooterComponent={
          cargando ? <ActivityIndicator style={styles.loader} /> : null
        }
      />

      {emisora && (
        <Modal
          visible={true}
          transparent={true}
          animationType="slide"
          onRequestClose={() => setEmisora(undefined)}
        >
          <Reproductor emisora={emisora} setEmisora={setEmisora} />
        </Modal>
      )}

      <View style={styles.filaTema}>
        <IconButton
          icon="weather-sunny"
          size={20}
          disabled={temaOscuroActivado}
          onPress={() => setTemaOscuroActivado(false)}
        />
        <Switch
          value={temaOscuroActivado}
          onValueChange={setTemaOscuroActivado}
        />
        <IconButton
          icon="weather-night"
          size={20}
          disabled={!temaOscuroActivado}
          onPress={() => setTemaOscuroActivado(true)}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 16,
  },
  titulo: {
    textAlign: 'center',
    marginBottom: 12,
  },
  searchbar: {
    marginHorizontal: 12,
    marginBottom: 8,
  },
  loader: {
    marginVertical: 16,
  },
  filaTema: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
});
import Slider from '@react-native-community/slider';
import { Audio } from 'expo-av';
import React, { useEffect, useRef, useState } from 'react';
import { Alert, Image, Pressable, StyleSheet, View } from 'react-native';
import { Icon, IconButton, Text, useTheme } from 'react-native-paper';
import { Emisora } from '../model/Types';

type ReproductorProps = {
  emisora: Emisora;
  setEmisora: React.Dispatch<React.SetStateAction<Emisora | undefined>>;
};

export default function Reproductor({ emisora, setEmisora }: ReproductorProps) {
  const theme = useTheme();
  const radio = useRef<Audio.Sound>(new Audio.Sound());

  const [reproduciendo, setReproduciendo] = useState<boolean | undefined>(false);
  const [volumen, setVolumen] = useState<number>(1);

  useEffect(() => {
    radio.current.setVolumeAsync(volumen).catch(() => {});
  }, [volumen]);

  async function reproducir() {
    try {
      await radio.current.unloadAsync().catch(() => {});
      await radio.current.loadAsync(
        { uri: emisora.url },
        { shouldPlay: true, volume: volumen }
      );
      setReproduciendo(true);
    } catch (error: any) {
      setReproduciendo(false);
      Alert.alert('Error', error?.message ?? 'No se pudo reproducir la emisora');
    }
  }

  async function detenerReproduccion() {
    try {
      await radio.current.stopAsync().catch(() => {});
      await radio.current.unloadAsync().catch(() => {});
    } finally {
      setReproduciendo(false);
    }
  }

  function playPulsado() {
    if (reproduciendo === false) {
      setReproduciendo(true);
      reproducir();
    } else if (reproduciendo === true) {
      setReproduciendo(false);
      detenerReproduccion();
    }
  }

  const urlBandera = emisora.codigoPais
    ? `https://flagsapi.com/${emisora.codigoPais.toUpperCase()}/flat/32.png`
    : undefined;

  return (
    <View style={styles.pantallaCompleta}>
      <Pressable
        style={styles.fondoOscuro}
        onPress={() => {
          detenerReproduccion();
          setEmisora(undefined);
        }}
      />

      <View
        style={[
          styles.panelReproductor,
          { backgroundColor: theme.colors.elevation.level3 },
        ]}
      >
        <Image
          source={{ uri: emisora.icono }}
          style={styles.imagenEmisora}
          resizeMode="contain"
        />

        <Text variant="titleMedium" style={styles.nombreEmisora}>
          {emisora.nombre}
        </Text>

        <View style={styles.filaPais}>
          {urlBandera && (
            <Image
              source={{ uri: urlBandera }}
              style={styles.bandera}
              resizeMode="contain"
            />
          )}
          <Text variant="bodyMedium">{emisora.pais}</Text>
        </View>

        <IconButton
          icon={reproduciendo ? 'pause-circle' : 'play-circle'}
          iconColor={theme.colors.primary}
          size={64}
          loading={reproduciendo === undefined}
          onPress={playPulsado}
        />

        <View style={styles.filaVolumen}>
          <Icon
            source="volume-low"
            size={22}
            color={theme.colors.onSurfaceVariant}
          />
          <Slider
            style={styles.slider}
            minimumValue={0}
            maximumValue={1}
            step={0.01}
            value={volumen}
            onValueChange={setVolumen}
            minimumTrackTintColor={theme.colors.primary}
            thumbTintColor={theme.colors.primary}
          />
          <Icon
            source="volume-high"
            size={22}
            color={theme.colors.onSurfaceVariant}
          />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  pantallaCompleta: {
    flex: 1,
  },
  fondoOscuro: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
  },
  panelReproductor: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 4,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    alignItems: 'center',
  },
  imagenEmisora: {
    width: '100%',
    aspectRatio: 16 / 9,
  },
  nombreEmisora: {
    marginTop: 12,
    textAlign: 'center',
  },
  filaPais: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 4,
  },
  bandera: {
    width: 32,
    height: 24,
  },
  filaVolumen: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    paddingHorizontal: 12,
    paddingBottom: 12,
  },
  slider: {
    flex: 1,
    marginHorizontal: 8,
  },
});
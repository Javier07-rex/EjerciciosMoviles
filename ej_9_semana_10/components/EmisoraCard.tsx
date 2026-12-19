import React from 'react';
import { FlatList, Image, StyleSheet } from 'react-native';
import { Card, Chip } from 'react-native-paper';
import { Emisora } from '../model/Types';

type EmisoraCardProps = {
  emisora: Emisora;
  setEmisora: React.Dispatch<React.SetStateAction<Emisora | undefined>>;
};

const EmisoraCardLambda = ({ emisora, setEmisora }: EmisoraCardProps) => {
  const subtitulo = emisora.idioma
    ? `${emisora.pais} (${emisora.idioma})`
    : emisora.pais;

  return (
    <Card style={styles.card} onPress={() => setEmisora(emisora)}>
      <Card.Title
        title={emisora.nombre}
        subtitle={subtitulo}
        left={() => (
          <Image
            source={{ uri: emisora.icono }}
            style={styles.icono}
            resizeMode="contain"
          />
        )}
      />
      <Card.Content>
        <FlatList
          data={emisora.tags}
          keyExtractor={(tag, index) => `${emisora.id}-${tag}-${index}`}
          numColumns={4}
          showsVerticalScrollIndicator={false}
          showsHorizontalScrollIndicator={false}
          scrollEnabled={false}
          columnWrapperStyle={styles.filaChips}
          renderItem={({ item }) => (
            <Chip compact style={styles.chip}>
              {item}
            </Chip>
          )}
        />
      </Card.Content>
    </Card>
  );
};

const styles = StyleSheet.create({
  card: {
    marginHorizontal: 12,
    marginVertical: 6,
  },
  icono: {
    width: 44,
    height: 44,
    borderRadius: 22,
  },
  filaChips: {
    flexWrap: 'wrap',
    gap: 6,
  },
  chip: {
    marginVertical: 2,
  },
});

const EmisoraCard = React.memo(
  EmisoraCardLambda,
  (prevProps, nextProps) => prevProps.emisora.id === nextProps.emisora.id
);
export default EmisoraCard
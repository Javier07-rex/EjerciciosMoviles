import { ScrollView, StyleSheet, useColorScheme, View } from 'react-native'
import { Appbar, Avatar, Badge, Card, PaperProvider, Searchbar, SegmentedButtons, useTheme, Text, Chip, ProgressBar, Button, Surface, List, Divider, TextInput, FAB } from 'react-native-paper'
import { temaClaro } from './themes/TemaClaro';
import { temaOscuro } from './themes/TemaOscuro';


export function getRootComponent() {
  const estilo = useColorScheme();
  const cambioEstilo=estilo === 'dark'? temaOscuro : temaClaro;
  return (
    <PaperProvider theme={cambioEstilo}>
      <App />
    </PaperProvider>
  )
}

export default function App() {
  const tema = useTheme();
  return (
    <View>
      <ScrollView showsVerticalScrollIndicator={false} >
        <View style={{ backgroundColor: tema.colors.background }}>
          <Appbar.Header elevated={true}
            style={{ backgroundColor: tema.colors.primary }}>
            <Appbar.Action icon={"menu"}
              iconColor={tema.colors.onPrimary}></Appbar.Action>
            <Appbar.Content title="Excursiones Roberto"
              titleStyle={{ color: tema.colors.onPrimary }} ></Appbar.Content>
            <Appbar.Action icon={"bell-outline"}
              iconColor={tema.colors.onPrimary}></Appbar.Action>
            <Avatar.Icon icon={"account"}
              size={36}
              style={{ marginRight: 12, backgroundColor: tema.colors.secondary }}></Avatar.Icon>
          </Appbar.Header>
          <View style={{ padding: 16, paddingBottom: 100, gap: 16 }}>
            <Searchbar value=''
              placeholder="Buscar ofertas"
              iconColor={tema.colors.onSurface}
              placeholderTextColor={tema.colors.onSurfaceVariant}
              inputStyle={{ color: tema.colors.onSurface }}
              style={{ marginTop: 8, backgroundColor: tema.colors.background, borderRadius: 16, borderWidth: 1, borderColor: tema.colors.outline }}
            ></Searchbar>
            <SegmentedButtons buttons={[
              {
                value: "home",
                label: "Inicio",
                icon: "home-outline"
              },
              {
                value: "ofertas",
                label: "Ofertas",
                icon: "chart-line"
              },
              {
                value: "settings",
                label: "Ajustes",
                icon: "cog-outline"
              }
            ]}
              value={"ofertas"}
              style={{ marginTop: 8 }}
            ></SegmentedButtons>
            <Card mode="elevated"
              elevation={2}
              style={{ marginTop: 8, backgroundColor: tema.colors.surface }}>
              <Card.Cover source={require("./assets/alhambra.jpg")}></Card.Cover>
              <Card.Title title="Visita la Alhambra" subtitle="Granada, España" left={() => <Avatar.Icon size={42} icon="castle" style={{ backgroundColor: tema.colors.primaryContainer }} />} right={() => <Badge style={{ marginRight: 16 }}>Alta demanda</Badge>}></Card.Title>
              <Card.Content >
                <Text variant="bodyMedium">La Alhambra es un conjunto monumental de origen nazarí situado en Granada, reconocido por su impresionante arquitectura, jardines y palacios</Text>
                <View style={styles.fila}>
                  <Chip icon={"check-circle"}>Activo</Chip>
                  <Chip icon={"calendar"}>Fechas libres</Chip>
                  <Chip icon={"star-outline"}>Favorito</Chip>
                </View>
                <Text variant="labelMedium" style={{ marginTop: 20 }}>Plazas libres</Text>
                <ProgressBar progress={0.72} color={tema.colors.primary} style={{ marginTop: 8 }}></ProgressBar>
                <Card.Actions>
                  <Button>Cancelar</Button>
                  <Button>Reservar</Button>
                </Card.Actions>
              </Card.Content>
            </Card>
            <Surface elevation={2} style={{ marginTop: 8, backgroundColor: tema.colors.surface, borderRadius: tema.roundness }} >
              <List.Item title="Notificaciones" description="Recibir avisos de nuevas ofertas" left={() => <List.Icon icon={"bell-outline"} style={{marginLeft:20}}></List.Icon>}></List.Item>
              <Divider></Divider>
              <List.Item title="Tema" description="Cambiar el tema de colores de la app" left={() => <List.Icon icon={"palette-outline"} style={{marginLeft:20}}></List.Icon>}></List.Item>
            </Surface>
            <TextInput mode="outlined" label={"Presupuesto disponible"} style={{ margin: 8 }} left={<TextInput.Icon icon={"cash"}></TextInput.Icon>} right={<TextInput.Icon icon={"currency-eur"}></TextInput.Icon>}></TextInput>
            <Button>Mostrar ofertas</Button>
          </View>
        </View>
      </ScrollView>
      <FAB icon={"plus"} label="Nuevo" color={tema.colors.primary} style={[styles.fab, { backgroundColor: tema.colors.onPrimary }]}>
      </FAB>
    </View>


  )
}

const styles = StyleSheet.create({
  fila: {
    flexDirection: "row",
    gap: 8,
    marginTop: 16,
  },
  fab: {
    position: "absolute",
    right: 16,
    bottom: 16,

  }
})
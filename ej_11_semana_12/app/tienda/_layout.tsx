import { useTema } from '@/hooks/useTema'
import { useCarrito } from '@/store/CarritoStore'
import { Tabs } from 'expo-router'
import { StyleSheet, View } from 'react-native'
import { Badge, Icon } from 'react-native-paper'

export default function _layout() {
  const tema = useTema()
  const carrito = useCarrito()
  return (
    <Tabs screenOptions={{ tabBarActiveTintColor: tema.colors.primary, tabBarInactiveTintColor: tema.colors.onSurfaceVariant, tabBarStyle: { backgroundColor: tema.colors.surface, borderStartColor: "outline" } }}>
      <Tabs.Screen name='inicio' options={{
        headerShown: false, tabBarIcon: ({ color, size }) =>
          <View>
            <Icon source={"home-outline"} size={size} color={color as string}></Icon>
            {carrito.carrito.productos.length > 0 ?
            <Badge size={16} style={{backgroundColor:tema.colors.tertiary, color:tema.colors.onTertiary, position:"absolute",borderTopWidth:-4 ,borderRightWidth:-10}}>{carrito.carrito.productos.length}</Badge>
            :
            <></>}
          </View>
      }} />
      <Tabs.Screen name='carrito' options={{ headerShown: false, tabBarIcon: ({ color, size }) => <Icon source={"cart-outline"} size={size} color={color as string} ></Icon> }} />
      <Tabs.Screen name='soporte' options={{ title: "Soporte", tabBarIcon: ({ color, size }) => <Icon source={"face-agent"} size={size} color={color as string}></Icon> }} />
    </Tabs>
  )
}

const styles = StyleSheet.create({})
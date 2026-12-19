import { useTema } from '@/hooks/useTema'
import { Tabs } from 'expo-router'
import { StyleSheet } from 'react-native'
import { Icon, PaperProvider } from 'react-native-paper'

export default function _layout() {
    const tema = useTema()
    return (
        <PaperProvider theme={tema} >
            <Tabs screenOptions={{headerShown:false}}>
                <Tabs.Screen name="lugares" options={{
                    title:"Lugares",
                    tabBarIcon:(configuracion)=> <Icon color={configuracion.color?.toString()} source={"earth"} size={24}/>,
                    tabBarActiveTintColor:tema.colors.primary,
                    tabBarInactiveTintColor:tema.colors.onSurfaceDisabled,
                    tabBarStyle:{
                        backgroundColor:tema.colors.surface,
                        borderTopColor:tema.colors.outlineVariant,
                        borderWidth:1
                    } }}  />
                <Tabs.Screen name="quiz" options={{
                    title:"Quiz",
                    tabBarIcon:(configuracion)=> <Icon color={configuracion.color?.toString()} source={"brain"} size={24}/>,
                    tabBarActiveTintColor:tema.colors.primary,
                    tabBarInactiveTintColor:tema.colors.onSurfaceDisabled,
                    tabBarStyle:{
                        backgroundColor:tema.colors.surface,
                        borderTopColor:tema.colors.outlineVariant,
                        borderWidth:1
                    } }}/>
                <Tabs.Screen name="Consejos" options={{
                    title:"Consejos",
                    tabBarIcon:(configuracion)=> <Icon color={configuracion.color?.toString()} source={"lightbulb-on-outline"} size={24}/>,
                    tabBarActiveTintColor:tema.colors.primary,
                    tabBarInactiveTintColor:tema.colors.onSurfaceDisabled,
                    tabBarStyle:{
                        backgroundColor:tema.colors.surface,
                        borderTopColor:tema.colors.outlineVariant,
                        borderWidth:1
                    } }}/>
                    
            </Tabs>
        </PaperProvider>
    )
}

const styles = StyleSheet.create({})
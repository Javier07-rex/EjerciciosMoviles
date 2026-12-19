import { Redirect } from 'expo-router'
import { StyleSheet } from 'react-native'

export default function index() {
  return (
    <Redirect href={"./tienda/inicio"}>
    </Redirect>
  )
}


const styles = StyleSheet.create({})
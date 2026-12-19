import AsyncStorage from "@react-native-async-storage/async-storage";
import { Paises } from "../model/Pais";

export async function ponerNombreCache(nombre:string, paises:Paises):Promise<void> {
    const json = JSON.stringify(paises)
    await AsyncStorage.setItem(nombre,json)
    
}
export function getNombreCache(nombre:string):Promise<Paises> {
    return AsyncStorage.getItem(nombre).then(json => {
        if(json === null) throw new Error("No se encuentra el nombre en el Async Storage")
        return JSON.parse(json) as Paises
    })
}
import axios from "axios"

export async function consultarNombrePais(codigo:string):Promise<string> {
    const url = `https://api.worldbank.org/v2/es/country/ES/${codigo}?format=json`
    const respuesta = await axios.get<string>(url)
    return respuesta.data
    
}
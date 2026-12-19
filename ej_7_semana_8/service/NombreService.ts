import { Paises } from "../model/Pais"
import { consultarApiNationalize } from "../api/NationalizeApi"
import { getNombreCache, ponerNombreCache } from "../cache/NombresCache"
import { consultarNombrePais } from "../api/WorldbankApi"

export async function obtenerProbabilidades(nombre: string): Promise<Paises> {
    if (nombre === "") throw new Error("El nombre está vacío")

    return getNombreCache(nombre).catch(() => {
        return consultarApiNationalize(nombre)
            .then(paises =>
                Promise.all(
                    paises.map(pais =>
                        consultarNombrePais(pais.country_id).then(n => {
                            pais.nombre = n
                        })
                    )
                ).then(() => paises)
            )
            .then(paises => ponerNombreCache(nombre, paises).then(() => paises))
    })
}
import axios from 'axios';
import { Emisora, Emisoras } from '../model/Types';

const BASE_URL = 'https://de1.api.radio-browser.info';
const IMAGEN_POR_DEFECTO = 'https://placehold.co/150x150/png?text=Sin+Imagen';

export const consultarEmisoras = async (
  nombre: string,
  offset: number,
  limit: number
): Promise<Emisoras> => {
  const nombreCodificado = encodeURIComponent(nombre.trim());
  const url = `${BASE_URL}/json/stations/byname/${nombreCodificado}`;

  const respuesta = await axios.get(url, {
    params: {
      offset,
      limit,
    },
    headers: {
      'User-Agent': 'Radios Mundo/1.0',
    },
  });

  const datosApi: any[] = respuesta.data;

  return datosApi.map((item): Emisora => {
    const tagsProcesados: string[] = item.tags
      ? String(item.tags)
          .split(',')
          .map((tag: string) => tag.trim())
          .filter((tag: string) => tag.length > 0)
          .slice(0, 8)
      : [];

    return {
      id: item.stationuuid ?? '',
      nombre: item.name ?? 'Emisora sin nombre',
      icono:
        item.favicon && item.favicon.trim() !== ''
          ? item.favicon
          : IMAGEN_POR_DEFECTO,
      tags: tagsProcesados,
      pais: item.country ?? '',
      codigoPais: item.countrycode ?? '',
      idioma: item.language ?? '',
      url: item.url_resolved || item.url || '',
    };
  });
};
import { Producto, ProductoCompleto, Productos } from "@/model/Producto";
import axios from "axios";

const BASE_URL = "http://localhost:3000";

export async function consultarDestacados(): Promise<Productos> {
  const url = `${BASE_URL}/productos?destacado=true`;
  const respuesta = await axios.get<Productos>(url);
  return respuesta.data;
}
export async function consultarPorNombre(
  nombreCategoria: string,
): Promise<Productos> {
  const url = `${BASE_URL}/productos`;
  const respuesta = await axios.get<Productos>(url, {
    params: { nombre_like: nombreCategoria },
  });
  return respuesta.data;
}
export async function consultarPorCategoria(
  categoria: string,
): Promise<Productos> {
  const url = `${BASE_URL}/productos`;
  const respuesta = await axios.get<Productos>(url, {
    params: { categoria: categoria },
  });
  return respuesta.data;
}
export async function consultarProducto(id: string): Promise<Producto> {
  const url = `${BASE_URL}/productos/${id}`;
  const respuesta = await axios.get<Producto>(url);
  return respuesta.data;
}
export async function consultarProductoCompleto(
  id: string,
): Promise<ProductoCompleto> {
  const url = `${BASE_URL}/productos/${id}?_embed=caracteristicas&_embed=opiniones`;
  const respuesta = await axios.get<ProductoCompleto>(url);
  return respuesta.data;
}
export default {
  consultarDestacados,
  consultarPorNombre,
  consultarPorCategoria,
  consultarProducto,
  consultarProductoCompleto,
};

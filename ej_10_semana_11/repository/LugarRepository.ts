import { ListaLugares, Lugar, LugarCompleto } from "@/model/Lugar";
import axios from "axios";
import { Platform } from "react-native";

export default {
  cargarLugares,
  crearLugar,
  cargarLugarCompleto,
  BorrarLugar,
  actualizarLugar,
};
const IP_FAKEAPI = Platform.OS === "android" ? "10.0.2.2" : "localhost";
export async function cargarLugares(): Promise<ListaLugares> {
  const url = `http://${IP_FAKEAPI}:3000/lugares`;
  const respuesta = await axios.get<ListaLugares>(url);
  return respuesta.data;
}
export async function crearLugar(
  nombre: string,
  pais: string,
  ciudad: string,
  foto: string,
  descripcion: string,
): Promise<Lugar> {
  const url = `http://${IP_FAKEAPI}:3000/lugares`;
  const p = { nombre, pais, ciudad, foto, descripcion };
  const respuesta = await axios.post<Lugar>(url, p);
  return respuesta.data;
}
export async function cargarLugarCompleto(id: string): Promise<LugarCompleto> {
  const url = `http://${IP_FAKEAPI}:3000/lugares/${id}`;
  const respuesta = await axios.get<LugarCompleto>(url);
  return respuesta.data;
}
export async function BorrarLugar(id: string): Promise<void> {
  const url = `http://${IP_FAKEAPI}:3000/lugares/${id}`;
  const respuesta = await axios.delete<void>(url);
  return respuesta.data;
}
export async function actualizarLugar(
  id: string,
  nombre: string,
  pais: string,
  ciudad: string,
  foto: string,
  descripcion: string,
): Promise<LugarCompleto> {
  const url = `http://${IP_FAKEAPI}:3000/lugares/${id}`;
  const l = { id, nombre, pais, ciudad, foto, descripcion };
  const respuesta = await axios.put<LugarCompleto>(url, l);
  return respuesta.data;
}

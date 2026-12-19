import { ListaLugares, Lugar, LugarCompleto } from "@/model/Lugar";
import LugarRepository from "@/repository/LugarRepository";

export async function cargarLugares(): Promise<ListaLugares> {
  return await LugarRepository.cargarLugares();
}
export async function crearLugar(
  nombre: string,
  pais: string,
  ciudad: string,
  foto: string,
  descripcion: string,
): Promise<Lugar> {
  return await LugarRepository.crearLugar(
    nombre,
    pais,
    ciudad,
    foto,
    descripcion,
  );
}
export async function cargarLugarCompleto(id: string): Promise<LugarCompleto> {
  return await LugarRepository.cargarLugarCompleto(id);
}
export async function BorrarLugar(id: string): Promise<void> {
  return await LugarRepository.BorrarLugar(id);
}
export async function actualizarLugar(
  id: string,
  nombre: string,
  pais: string,
  ciudad: string,
  foto: string,
  descripcion: string,
): Promise<LugarCompleto> {
  return await LugarRepository.actualizarLugar(
    id,
    nombre,
    pais,
    ciudad,
    foto,
    descripcion,
  );
}

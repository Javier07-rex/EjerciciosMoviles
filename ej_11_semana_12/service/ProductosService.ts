import { Producto, ProductoCompleto, Productos } from "@/model/Producto";
import ProductosRepository from "@/repository/ProductosRepository";

const ICONOS: Record<string, string> = {
  Procesadores: "cpu-64-bit",
  "Tarjetas gráficas": "expansión-card",
  Memorias: "memory",
  Almacenamiento: "harddisk",
  Monitores: "monitor",
  Periféricos: "keyboard",
  Portátiles: "laptop",
};

export function getCategorias(): string[] {
  return Object.keys(ICONOS);
}
export function getIconoCategoria(tituloCategoria: string): string {
  return ICONOS[tituloCategoria];
}

export async function consultarDestacados(): Promise<Productos> {
  return ProductosRepository.consultarDestacados();
}
export async function consultarPorNombre(
  nombreCategoria: string,
): Promise<Productos> {
  if (nombreCategoria === "") throw Error("El nombre está vacío");
  return ProductosRepository.consultarPorNombre(nombreCategoria);
}
export async function consultarPorCategoria(
  categoria: string,
): Promise<Productos> {
  return ProductosRepository.consultarPorCategoria(categoria);
}
export async function consultarProducto(id: string): Promise<Producto> {
  return ProductosRepository.consultarProducto(id);
}
export async function consultarProductoCompleto(
  id: string,
): Promise<ProductoCompleto> {
  return ProductosRepository.consultarProductoCompleto(id);
}
export default {
  getCategorias,
  getIconoCategoria,
  consultarDestacados,
  consultarPorNombre,
  consultarPorCategoria,
  consultarProducto,
  consultarProductoCompleto,
};

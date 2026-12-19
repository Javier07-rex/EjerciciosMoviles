import { Opiniones } from "@/model/Opinion";
import { Producto, ProductoCompleto } from "@/model/Producto";

export function calcularMedia(listaNumeros: Array<number>): number {
  const objetoretornado: number =
    listaNumeros.length > 0
      ? listaNumeros.reduce((acu, numeros) => acu + numeros, 0) /
        listaNumeros.length
      : 0;
  return objetoretornado;
}
export function calcularMediaValoraciones(opiniones: Opiniones): number {
  const objetoretornado: number =
    opiniones.length > 0
      ? opiniones.reduce((acu, opiniones) => acu + opiniones.valoracion, 0) /
        opiniones.length
      : 0;
  return objetoretornado;
}
export function reducirProductoCompleto(
  productoCompleto: ProductoCompleto,
): Producto {
  const producto: Producto = {
    id: productoCompleto.id,
    nombre: productoCompleto.nombre,
    marca: productoCompleto.marca,
    categoria: productoCompleto.categoria,
    descripcion: productoCompleto.descripcion,
    foto: productoCompleto.foto,
    precio: productoCompleto.precio,
    destacado: productoCompleto.destacado,
    totalOpiniones: productoCompleto.totalOpiniones,
    mediaValoraciones: productoCompleto.mediaValoraciones,
  };
  return producto;
}

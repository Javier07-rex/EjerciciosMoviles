import { Caracteristicas } from "./Caracteristicas";
import { Opiniones } from "./Opinion";

export type Producto = {
  id: string;
  nombre: string;
  marca: string;
  categoria: string;
  descripcion: string;
  foto: string;
  precio: number;
  destacado: boolean;
  totalOpiniones: number;
  mediaValoraciones: number;
};
export type ProductoCompleto = {
  id: string;
  nombre: string;
  marca: string;
  categoria: string;
  descripcion: string;
  foto: string;
  precio: number;
  destacado: boolean;
  totalOpiniones: number;
  mediaValoraciones: number;
  caracteristicas: Caracteristicas;
  opiniones: Opiniones;
};
export type Productos = Array<Producto>;

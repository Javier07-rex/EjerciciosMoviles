import { Carrito, CARRITO_VACIO } from "@/model/Carrito";
import { Producto } from "@/model/Producto";
import { create } from "zustand";

export type CarritoStore = {
  carrito: Carrito;
  setCarrito: (carrito: Carrito) => void;
  addProducto: (producto: Producto) => void;
  borrarProducto: (id: string) => void;
  getPrecioCarrito: () => number;
};
export const useCarrito = create<CarritoStore>((set, get) => ({
  carrito: CARRITO_VACIO,
  setCarrito: (nuevoCarrito: Carrito) => {
    set({ carrito: nuevoCarrito });
  },
  addProducto: (producto: Producto) => {
    const c: Carrito = get().carrito;
    const carritoNuevo: Carrito = {
      productos: [...c.productos, producto],
    };
    set({ carrito: carritoNuevo });
  },
  borrarProducto: (id: string) => {
    const c: Carrito = get().carrito;
    const carritoNuevo: Carrito = {
      productos: c.productos.filter((producto) => producto.id !== id),
    };
    set({ carrito: carritoNuevo });
  },
  getPrecioCarrito: () => {
    const c: Carrito = get().carrito;
    return c.productos.reduce((acu, producto) => acu + producto.precio, 0);
  },
}));

import type { Nivel } from "./constantes";

export interface ProductoCatalogo {
  id: number;
  titulo: string;
  descripcion: string | null;
  precio: number;
  stock: number;
  fotoUrl: string | null;
  categoria: string | null;
}

export interface RecompensaImportada {
  tipo: "producto";
  nombre: string;
  descripcion: string | null;
  puntos: number;
  stock: number;
  nivelMinimo: Nivel;
  limitePorCliente: null;
  activo: boolean;
  descuentoTipo: null;
  descuentoValor: null;
  compraMinima: null;
  vigenciaDias: null;
}

// 1 punto equivale a $1 del precio del producto; como se gana 1 punto por cada $10 gastados, el cliente recupera cerca del 10 %.
export const puntosPorPrecio = (precio: number) => Math.max(1, Math.round(precio));

const conMayuscula = (texto: string) => texto.charAt(0).toUpperCase() + texto.slice(1);

// Entra inactiva para que el equipo revise nombre y foto antes de mostrarla a los clientes.
export function recompensaDesdeProducto(producto: ProductoCatalogo): RecompensaImportada {
  return {
    tipo: "producto",
    nombre: conMayuscula(producto.titulo.trim()).slice(0, 80),
    descripcion: producto.descripcion?.slice(0, 300) ?? null,
    puntos: puntosPorPrecio(producto.precio),
    stock: producto.stock,
    nivelMinimo: "Bronce",
    limitePorCliente: null,
    activo: false,
    descuentoTipo: null,
    descuentoValor: null,
    compraMinima: null,
    vigenciaDias: null,
  };
}

import { describe, expect, it } from "vitest";
import { puntosPorPrecio, recompensaDesdeProducto } from "@/domain/productoRecompensa";
import { normalizarProducto } from "@/infrastructure/fakeapi/productos";

const crudo = { id: 7, title: "itaque sunt", description: "Texto", price: 105.72, stock: 359.9, thumbnail: "https://x.test/a.jpg", category: { name: "Electronics" } };

describe("importación de productos como recompensas", () => {
  it("normaliza un producto válido", () => {
    expect(normalizarProducto(crudo)).toMatchObject({ id: 7, titulo: "itaque sunt", precio: 105.72, stock: 359, categoria: "Electronics" });
  });

  it("descarta productos sin id, nombre o precio válido y corrige un stock inválido", () => {
    expect(normalizarProducto({ ...crudo, id: "7" })).toBeNull();
    expect(normalizarProducto({ ...crudo, title: "  " })).toBeNull();
    expect(normalizarProducto({ ...crudo, price: "abc" })).toBeNull();
    expect(normalizarProducto({ ...crudo, price: 0 })).toBeNull();
    expect(normalizarProducto({ ...crudo, stock: null })?.stock).toBe(0);
  });

  it("1 punto equivale a 1 peso del precio y nunca baja de 1", () => {
    expect(puntosPorPrecio(105.72)).toBe(106);
    expect(puntosPorPrecio(0.2)).toBe(1);
  });

  it("la recompensa importada entra inactiva, con nombre en mayúscula y stock del producto", () => {
    const producto = normalizarProducto(crudo)!;
    expect(recompensaDesdeProducto(producto)).toMatchObject({ tipo: "producto", nombre: "Itaque sunt", puntos: 106, stock: 359, activo: false });
  });
});

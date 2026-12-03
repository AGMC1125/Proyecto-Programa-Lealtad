import { describe, expect, it } from "vitest";
import { motivoRecompensaInvalida, type DatosRecompensa } from "@/domain/recompensa";

const producto: DatosRecompensa = { tipo: "producto", stock: 10, descuentoTipo: null, descuentoValor: null, vigenciaDias: null };
const descuento: DatosRecompensa = { tipo: "descuento", stock: null, descuentoTipo: "porcentaje", descuentoValor: 10, vigenciaDias: 30 };

describe("validación de recompensas", () => {
  it("acepta un producto con stock y un descuento completo", () => {
    expect(motivoRecompensaInvalida(producto)).toBeNull();
    expect(motivoRecompensaInvalida(descuento)).toBeNull();
  });

  it("un producto sin stock no es válido, pero un descuento puede ser ilimitado", () => {
    expect(motivoRecompensaInvalida({ ...producto, stock: null })).toMatch(/stock/);
    expect(motivoRecompensaInvalida({ ...descuento, stock: null })).toBeNull();
  });

  it("un descuento necesita tipo, valor y vigencia, y el porcentaje no pasa de 100", () => {
    expect(motivoRecompensaInvalida({ ...descuento, descuentoTipo: null })).toMatch(/tipo/);
    expect(motivoRecompensaInvalida({ ...descuento, descuentoValor: null })).toMatch(/valor/);
    expect(motivoRecompensaInvalida({ ...descuento, descuentoValor: 150 })).toMatch(/100/);
    expect(motivoRecompensaInvalida({ ...descuento, vigenciaDias: null })).toMatch(/vigencia/);
    expect(motivoRecompensaInvalida({ ...descuento, descuentoTipo: "monto_fijo", descuentoValor: 150 })).toBeNull();
  });
});

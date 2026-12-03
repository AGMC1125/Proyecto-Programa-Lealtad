import { describe, expect, it } from "vitest";
import { mensajeDeCumpleanos, mensajeParaClienteEnRiesgo } from "@/domain/mensajes";

const oferta = { nombre: "10% de descuento", puntos: 1500 };

describe("mensajes sugeridos para clientes", () => {
  it("el mensaje de riesgo usa el primer nombre, los días y el descuento sugerido", () => {
    const texto = mensajeParaClienteEnRiesgo("Ana María López", 140, oferta);
    expect(texto).toContain("Hola Ana,");
    expect(texto).toContain("140 días");
    expect(texto).toContain("«10% de descuento»");
  });

  it("el mensaje de cumpleaños felicita y sugiere el descuento", () => {
    expect(mensajeDeCumpleanos("Luis Pérez", oferta)).toContain("¡Feliz cumpleaños, Luis!");
  });

  it("sin descuento activo invita a revisar las recompensas", () => {
    expect(mensajeDeCumpleanos("Luis Pérez", null)).toContain("revisa las recompensas");
  });
});

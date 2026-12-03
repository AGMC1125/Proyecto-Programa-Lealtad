import { describe, expect, it } from "vitest";
import {
  mensajeCanjeCancelado,
  mensajeCanjeEntregado,
  mensajeCanjeRegistrado,
  mensajeCuponPorVencer,
} from "@/domain/notificaciones";

describe("mensajes de notificaciones del portal", () => {
  it("un canje con cupón muestra el código y uno de producto avisa de la entrega", () => {
    expect(mensajeCanjeRegistrado("Taza", "LEAL-7Q4K-92XM")).toContain("LEAL-7Q4K-92XM");
    expect(mensajeCanjeRegistrado("Taza", null)).toContain("Te avisaremos cuando esté entregado");
  });

  it("distingue producto entregado de cupón aplicado", () => {
    expect(mensajeCanjeEntregado("Taza", false)).toBe("Tu canje de «Taza» ya fue entregado.");
    expect(mensajeCanjeEntregado("10% de descuento", true)).toBe("Tu cupón de «10% de descuento» fue aplicado.");
  });

  it("la cancelación informa los puntos devueltos", () => {
    expect(mensajeCanjeCancelado("Taza", 500)).toContain("500 puntos");
  });

  it("el aviso de vencimiento incluye el código para no repetirse", () => {
    expect(mensajeCuponPorVencer("LEAL-7Q4K-92XM", "10% de descuento", "5 dic 2026")).toContain("LEAL-7Q4K-92XM");
  });
});

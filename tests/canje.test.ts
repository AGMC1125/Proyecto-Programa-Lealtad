import { describe, expect, it } from "vitest";
import { motivoDeRechazo, motivoNoCancelable, type RecompensaParaCanje, type SituacionDelCliente } from "@/domain/canje";

const recompensa: RecompensaParaCanje = { activo: true, stock: 5, puntos: 100, nivelMinimo: "Bronce", limitePorCliente: null };
const cliente: SituacionDelCliente = { nivel: "Bronce", saldo: 500, canjesPrevios: 0 };

describe("reglas de canje", () => {
  it("acepta un canje que cumple todo", () => {
    expect(motivoDeRechazo(recompensa, cliente)).toBeNull();
  });

  it("rechaza recompensas inactivas o agotadas, pero acepta stock ilimitado", () => {
    expect(motivoDeRechazo({ ...recompensa, activo: false }, cliente)).toMatch(/no está disponible/);
    expect(motivoDeRechazo({ ...recompensa, stock: 0 }, cliente)).toMatch(/agotada/);
    expect(motivoDeRechazo({ ...recompensa, stock: null }, cliente)).toBeNull();
  });

  it("exige el nivel mínimo", () => {
    const oro = { ...recompensa, nivelMinimo: "Oro" as const };
    expect(motivoDeRechazo(oro, { ...cliente, nivel: "Plata" })).toMatch(/nivel Oro/);
    expect(motivoDeRechazo(oro, { ...cliente, nivel: "Oro" })).toBeNull();
  });

  it("respeta el límite por cliente", () => {
    const limitada = { ...recompensa, limitePorCliente: 2 };
    expect(motivoDeRechazo(limitada, { ...cliente, canjesPrevios: 1 })).toBeNull();
    expect(motivoDeRechazo(limitada, { ...cliente, canjesPrevios: 2 })).toMatch(/límite/);
  });

  it("exige saldo suficiente y acepta saldo exacto", () => {
    expect(motivoDeRechazo(recompensa, { ...cliente, saldo: 99 })).toMatch(/Puntos insuficientes/);
    expect(motivoDeRechazo(recompensa, { ...cliente, saldo: 100 })).toBeNull();
  });
});

describe("cancelación de canjes", () => {
  const ahora = new Date("2026-12-02T12:00:00Z");
  const vigente = { estado: "vigente", venceEn: new Date("2026-12-10T00:00:00Z") };

  it("permite cancelar un canje pendiente, con o sin cupón vigente", () => {
    expect(motivoNoCancelable("pendiente", null, ahora)).toBeNull();
    expect(motivoNoCancelable("pendiente", vigente, ahora)).toBeNull();
  });

  it("no cancela canjes ya cancelados o entregados", () => {
    expect(motivoNoCancelable("cancelado", null, ahora)).toMatch(/ya está cancelado/);
    expect(motivoNoCancelable("entregado", null, ahora)).toMatch(/entregado/);
  });

  it("un cupón vencido no devuelve puntos", () => {
    expect(motivoNoCancelable("pendiente", { estado: "vigente", venceEn: new Date("2026-12-01T00:00:00Z") }, ahora)).toMatch(/venció/);
    expect(motivoNoCancelable("pendiente", { estado: "vencido", venceEn: new Date("2026-12-10T00:00:00Z") }, ahora)).toMatch(/venció/);
  });
});

import { describe, expect, it } from "vitest";
import { fechaCumpleanosEnVentana } from "../../src/domain/cumpleanos";
import { esBisiesto } from "../../src/domain/fechas";
import { calcularFidelizacion } from "../../src/domain/fidelizacion";
import { faltanteParaSiguienteNivel, gasto12mCentavos, nivelPorGasto } from "../../src/domain/nivel";
import { crearPago, crearPedido } from "./ayudas";

describe("nivel", () => {
  it("respeta los límites de Bronce, Plata y Oro", () => {
    expect(nivelPorGasto(14_999_999)).toBe("Bronce");
    expect(nivelPorGasto(15_000_000)).toBe("Plata");
    expect(nivelPorGasto(40_000_000)).toBe("Plata");
    expect(nivelPorGasto(40_000_001)).toBe("Oro");
  });

  it("calcula cuánto falta para el siguiente nivel", () => {
    expect(faltanteParaSiguienteNivel(10_000_000)).toEqual({ siguiente: "Plata", faltanteCentavos: 5_000_000 });
    expect(faltanteParaSiguienteNivel(50_000_000)).toBeNull();
  });
});

describe("gasto de 12 meses", () => {
  const pagoEn = (pagadoEn: string, estado = "succeeded") =>
    crearPago({ monto: 100, moneda: "USD", pagadoEn, estado });

  it("incluye el día del corte y excluye el día 365 antes", () => {
    expect(gasto12mCentavos([pagoEn("2026-04-30T12:00:00+00:00")])).toBe(185_000);
    expect(gasto12mCentavos([pagoEn("2025-05-01T12:00:00+00:00")])).toBe(185_000);
    expect(gasto12mCentavos([pagoEn("2025-04-30T12:00:00+00:00")])).toBe(0);
  });

  it("solo suma pagos succeeded", () => {
    expect(gasto12mCentavos([pagoEn("2026-03-01T12:00:00+00:00", "refunded")])).toBe(0);
  });
});

describe("cliente en riesgo", () => {
  const pagoHace = (fecha: string) => crearPago({ pagadoEn: `${fecha}T12:00:00+00:00` });

  it("necesita 90 días o más sin actividad", () => {
    expect(calcularFidelizacion([pagoHace("2026-01-31")], []).enRiesgo).toBe(false);
    const enRiesgo = calcularFidelizacion([pagoHace("2026-01-30")], []);
    expect(enRiesgo.enRiesgo).toBe(true);
    expect(enRiesgo.diasSinActividad).toBe(90);
  });

  it("un pedido que no está cancelado cuenta como actividad", () => {
    const pedido = crearPedido({ estado: "pending", creadoEn: "2026-04-20T12:00:00+00:00" });
    expect(calcularFidelizacion([pagoHace("2026-01-01")], [pedido]).enRiesgo).toBe(false);
  });

  it("un pedido cancelado no cuenta como actividad", () => {
    const pedido = crearPedido({ estado: "cancelled", creadoEn: "2026-04-20T12:00:00+00:00" });
    expect(calcularFidelizacion([pagoHace("2026-01-01")], [pedido]).enRiesgo).toBe(true);
  });

  it("sin ningún pago succeeded no está en riesgo, y sin actividad los días son null", () => {
    expect(calcularFidelizacion([crearPago({ estado: "failed" })], []).enRiesgo).toBe(false);
    expect(calcularFidelizacion([], []).diasSinActividad).toBeNull();
  });
});

describe("cumpleaños próximos", () => {
  it("incluye del corte hasta 7 días después, ambos inclusive", () => {
    expect(fechaCumpleanosEnVentana("1990-04-29T00:00:00.000000Z")).toBeNull();
    expect(fechaCumpleanosEnVentana("1990-04-30T00:00:00.000000Z")).toBe("2026-04-30");
    expect(fechaCumpleanosEnVentana("1980-05-03T00:00:00.000000Z")).toBe("2026-05-03");
    expect(fechaCumpleanosEnVentana("1980-05-07T00:00:00.000000Z")).toBe("2026-05-07");
    expect(fechaCumpleanosEnVentana("1980-05-08T00:00:00.000000Z")).toBeNull();
  });

  it("no falla con fechas vacías o mal formadas, ni con el 29 de febrero", () => {
    expect(fechaCumpleanosEnVentana(null)).toBeNull();
    expect(fechaCumpleanosEnVentana("no-es-fecha")).toBeNull();
    expect(fechaCumpleanosEnVentana("2000-02-29T00:00:00.000000Z")).toBeNull();
    expect(esBisiesto(2028)).toBe(true);
    expect(esBisiesto(2026)).toBe(false);
  });
});

import { describe, expect, it } from "vitest";
import { calcularFidelizacion } from "../../src/domain/fidelizacion";
import { movimientoDeBono, movimientosDePago } from "../../src/domain/puntos";
import { crearPago, crearPedido } from "./ayudas";

describe("puntos por pago", () => {
  it("da 1 punto por cada 10 MXN, redondeando hacia abajo por pago", () => {
    const pago = crearPago({ id: 3220, monto: 2773.98, moneda: "EUR" });
    expect(movimientosDePago(pago)).toEqual([
      { fecha: "2026-03-10", tipo: "pago", referencia: "pago:3220", puntos: 5547 },
    ]);
  });

  it("un reembolso genera sus puntos y luego un movimiento negativo igual", () => {
    const movimientos = movimientosDePago(crearPago({ id: 7, estado: "refunded", monto: 100 }));
    expect(movimientos.map((m) => m.tipo)).toEqual(["pago", "reembolso"]);
    expect(movimientos[0].puntos + movimientos[1].puntos).toBe(0);
  });

  it("failed y disputed no generan puntos", () => {
    expect(movimientosDePago(crearPago({ estado: "failed" }))).toEqual([]);
    expect(movimientosDePago(crearPago({ estado: "disputed" }))).toEqual([]);
  });

  it("usa created_at cuando paid_at es null", () => {
    const pago = crearPago({ pagadoEn: null, creadoEn: "2026-02-01T10:00:00+00:00" });
    expect(movimientosDePago(pago)[0].fecha).toBe("2026-02-01");
  });
});

describe("bono por pedido", () => {
  it("da 250 puntos solo si está delivered y paid", () => {
    expect(movimientoDeBono(crearPedido({ id: 3047 }))).toEqual({
      fecha: "2026-04-02",
      tipo: "bono_orden_entregada",
      referencia: "orden:3047",
      puntos: 250,
    });
    expect(movimientoDeBono(crearPedido({ estado: "shipped" }))).toBeNull();
    expect(movimientoDeBono(crearPedido({ estadoPago: "pending" }))).toBeNull();
  });
});

describe("fecha de corte", () => {
  it("ignora pagos y pedidos con fecha local posterior al corte", () => {
    const pagoTarde = crearPago({ pagadoEn: "2026-05-01T06:00:00+00:00" });
    const pagoEnCorte = crearPago({ id: 2, pagadoEn: "2026-05-01T05:59:00+00:00" });
    const pedidoTarde = crearPedido({ creadoEn: "2026-05-02T10:00:00+00:00" });

    const resultado = calcularFidelizacion([pagoTarde, pagoEnCorte], [pedidoTarde]);
    expect(resultado.movimientos.map((m) => m.referencia)).toEqual(["pago:2"]);
  });

  it("ignora pagos en monedas que no están en la tabla", () => {
    const resultado = calcularFidelizacion([crearPago({ moneda: "MXN" })], []);
    expect(resultado.puntosGanados).toBe(0);
    expect(resultado.gastoCentavos).toBe(0);
  });
});

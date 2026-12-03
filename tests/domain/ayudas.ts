import type { PagoDominio, PedidoDominio } from "../../src/domain/tipos";

export function crearPago(datos: Partial<PagoDominio> = {}): PagoDominio {
  return {
    id: 1,
    clienteId: 1,
    monto: 1000,
    moneda: "USD",
    estado: "succeeded",
    pagadoEn: "2026-03-10T12:00:00+00:00",
    creadoEn: "2026-03-10T11:00:00+00:00",
    ...datos,
  };
}

export function crearPedido(datos: Partial<PedidoDominio> = {}): PedidoDominio {
  return {
    id: 1,
    clienteId: 1,
    estado: "delivered",
    estadoPago: "paid",
    creadoEn: "2026-04-02T12:00:00+00:00",
    ...datos,
  };
}

import { DIAS_MINIMOS_RIESGO, FECHA_CORTE } from "./constantes";
import { diasEntre } from "./fechas";
import { fechaDelPago, fechaDelPedido } from "./pagos";
import type { PagoDominio, PedidoDominio } from "./tipos";

export function diasSinActividad(pagosVigentes: PagoDominio[], pedidosVigentes: PedidoDominio[]): number | null {
  const fechas = [
    ...pagosVigentes.filter((pago) => pago.estado === "succeeded").map(fechaDelPago),
    ...pedidosVigentes.filter((pedido) => pedido.estado !== "cancelled").map(fechaDelPedido),
  ];
  if (fechas.length === 0) return null;
  const ultima = fechas.reduce((a, b) => (a > b ? a : b));
  return diasEntre(ultima, FECHA_CORTE);
}

export function esClienteEnRiesgo(pagosVigentes: PagoDominio[], dias: number | null): boolean {
  const tienePagoExitoso = pagosVigentes.some((pago) => pago.estado === "succeeded");
  return tienePagoExitoso && dias !== null && dias >= DIAS_MINIMOS_RIESGO;
}

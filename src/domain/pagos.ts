import { FECHA_CORTE } from "./constantes";
import { fechaLocalMexico } from "./fechas";
import { convertirAMxnCentavos } from "./moneda";
import type { PagoDominio, PedidoDominio } from "./tipos";

export function fechaDelPago(pago: PagoDominio): string {
  return fechaLocalMexico(pago.pagadoEn ?? pago.creadoEn);
}

export function fechaDelPedido(pedido: PedidoDominio): string {
  return fechaLocalMexico(pedido.creadoEn);
}

// Un pago cuenta solo si su moneda es conocida y su fecha local no pasa el corte.
export function pagosVigentes(pagos: PagoDominio[]): PagoDominio[] {
  return pagos.filter(
    (pago) => convertirAMxnCentavos(pago.monto, pago.moneda) !== null && fechaDelPago(pago) <= FECHA_CORTE,
  );
}

export function pedidosVigentes(pedidos: PedidoDominio[]): PedidoDominio[] {
  return pedidos.filter((pedido) => fechaDelPedido(pedido) <= FECHA_CORTE);
}

export function montoMxnCentavos(pago: PagoDominio): number {
  return convertirAMxnCentavos(pago.monto, pago.moneda) ?? 0;
}

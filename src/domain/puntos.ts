import { MXN_POR_PUNTO, PUNTOS_BONO_PEDIDO } from "./constantes";
import { fechaDelPago, fechaDelPedido, montoMxnCentavos } from "./pagos";
import type { MovimientoPuntos, PagoDominio, PedidoDominio } from "./tipos";

export function puntosDePago(pago: PagoDominio): number {
  return Math.floor(montoMxnCentavos(pago) / (MXN_POR_PUNTO * 100));
}

export function movimientosDePago(pago: PagoDominio): MovimientoPuntos[] {
  if (pago.estado !== "succeeded" && pago.estado !== "refunded") return [];
  const puntos = puntosDePago(pago);
  if (puntos === 0) return [];

  const base = { fecha: fechaDelPago(pago), referencia: `pago:${pago.id}` };
  const movimientos: MovimientoPuntos[] = [{ ...base, tipo: "pago", puntos }];
  if (pago.estado === "refunded") movimientos.push({ ...base, tipo: "reembolso", puntos: -puntos });
  return movimientos;
}

export function movimientoDeBono(pedido: PedidoDominio): MovimientoPuntos | null {
  if (pedido.estado !== "delivered" || pedido.estadoPago !== "paid") return null;
  return {
    fecha: fechaDelPedido(pedido),
    tipo: "bono_orden_entregada",
    referencia: `orden:${pedido.id}`,
    puntos: PUNTOS_BONO_PEDIDO,
  };
}

export function movimientosDeCliente(pagos: PagoDominio[], pedidos: PedidoDominio[]): MovimientoPuntos[] {
  const deBonos = pedidos.map(movimientoDeBono).filter((m): m is MovimientoPuntos => m !== null);
  const movimientos = [...pagos.flatMap(movimientosDePago), ...deBonos];
  return movimientos.sort((a, b) => a.fecha.localeCompare(b.fecha));
}

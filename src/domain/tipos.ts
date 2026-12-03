import type { Nivel } from "./constantes";

export interface PagoDominio {
  id: number;
  clienteId: number;
  monto: number;
  moneda: string;
  estado: string;
  pagadoEn: string | null;
  creadoEn: string;
}

export interface PedidoDominio {
  id: number;
  clienteId: number;
  estado: string;
  estadoPago: string;
  creadoEn: string;
}

export type TipoMovimiento = "pago" | "reembolso" | "bono_orden_entregada";

export interface MovimientoPuntos {
  fecha: string;
  tipo: TipoMovimiento;
  referencia: string;
  puntos: number;
}

export interface ResultadoFidelizacion {
  movimientos: MovimientoPuntos[];
  puntosGanados: number;
  gastoCentavos: number;
  nivel: Nivel;
  enRiesgo: boolean;
  diasSinActividad: number | null;
}

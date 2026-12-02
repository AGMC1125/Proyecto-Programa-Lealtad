import { nivelPorGasto, gasto12mCentavos } from "./nivel";
import { pagosVigentes, pedidosVigentes } from "./pagos";
import { movimientosDeCliente } from "./puntos";
import { diasSinActividad, esClienteEnRiesgo } from "./riesgo";
import type { PagoDominio, PedidoDominio, ResultadoFidelizacion } from "./tipos";

// Recibe todos los pagos y pedidos de UN cliente y devuelve su resultado a la fecha de corte.
export function calcularFidelizacion(pagos: PagoDominio[], pedidos: PedidoDominio[]): ResultadoFidelizacion {
  const pagosDelCorte = pagosVigentes(pagos);
  const pedidosDelCorte = pedidosVigentes(pedidos);

  const movimientos = movimientosDeCliente(pagosDelCorte, pedidosDelCorte);
  const gastoCentavos = gasto12mCentavos(pagosDelCorte);
  const dias = diasSinActividad(pagosDelCorte, pedidosDelCorte);

  return {
    movimientos,
    puntosGanados: movimientos.reduce((total, movimiento) => total + movimiento.puntos, 0),
    gastoCentavos,
    nivel: nivelPorGasto(gastoCentavos),
    enRiesgo: esClienteEnRiesgo(pagosDelCorte, dias),
    diasSinActividad: dias,
  };
}

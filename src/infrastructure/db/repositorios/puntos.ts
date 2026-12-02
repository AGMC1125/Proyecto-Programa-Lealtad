import type { ResultadoFidelizacion } from "@/domain/tipos";
import type { Ejecutor } from "../conexion";
import { enLotes } from "../lotes";

const LOTE = 1000;
const TIPOS_RECALCULABLES = ["pago", "reembolso", "bono_orden_entregada"];

export interface ResultadoDeCliente {
  clienteId: number;
  resultado: ResultadoFidelizacion;
}

// Reemplaza solo los movimientos que salen de la fuente; canje y devolucion nunca se tocan.
export async function reemplazarMovimientos(sql: Ejecutor, resultados: ResultadoDeCliente[]): Promise<void> {
  await sql`delete from movimientos_puntos where tipo in ${sql(TIPOS_RECALCULABLES)}`;

  const filas = resultados.flatMap(({ clienteId, resultado }) =>
    resultado.movimientos.map((m) => ({
      cliente_id: clienteId,
      fecha: m.fecha,
      tipo: m.tipo,
      referencia: m.referencia,
      puntos: m.puntos,
    })),
  );
  for (const lote of enLotes(filas, LOTE)) {
    await sql`insert into movimientos_puntos ${sql(lote)} on conflict (cliente_id, tipo, referencia) do nothing`;
  }
}

export async function guardarFidelizacion(sql: Ejecutor, resultados: ResultadoDeCliente[]): Promise<void> {
  for (const lote of enLotes(resultados, LOTE)) {
    const filas = lote.map(({ clienteId, resultado }) => ({
      cliente_id: clienteId,
      puntos_ganados: resultado.puntosGanados,
      gasto_12m: (resultado.gastoCentavos / 100).toFixed(2),
      nivel: resultado.nivel,
      en_riesgo: resultado.enRiesgo,
      dias_sin_actividad: resultado.diasSinActividad,
      calculado_en: new Date(),
    }));
    await sql`
      insert into fidelizacion_clientes ${sql(filas)}
      on conflict (cliente_id) do update set
        puntos_ganados = excluded.puntos_ganados, gasto_12m = excluded.gasto_12m, nivel = excluded.nivel,
        en_riesgo = excluded.en_riesgo, dias_sin_actividad = excluded.dias_sin_actividad,
        calculado_en = excluded.calculado_en`;
  }
}

import type { Inconsistencia } from "@/infrastructure/fakeapi/normalizar";
import type { Ejecutor } from "../conexion";
import { enLotes } from "../lotes";

const MINUTOS_PARA_CONSIDERAR_ABANDONADA = 10;

export async function hayCorridaEnCurso(sql: Ejecutor): Promise<boolean> {
  const [fila] = await sql`
    select count(*)::int as total from sync_runs
    where estado = 'en_curso' and inicio > now() - make_interval(mins => ${MINUTOS_PARA_CONSIDERAR_ABANDONADA})`;
  return fila.total > 0;
}

export async function iniciarCorrida(sql: Ejecutor): Promise<number> {
  const [fila] = await sql`insert into sync_runs default values returning id`;
  return Number(fila.id);
}

export async function terminarCorrida(
  sql: Ejecutor,
  id: number,
  estado: "exitosa" | "fallida",
  requests: number,
  detalle: string,
): Promise<void> {
  await sql`update sync_runs set fin = now(), estado = ${estado}, requests = ${requests}, detalle = ${detalle} where id = ${id}`;
}

export async function reemplazarInconsistencias(sql: Ejecutor, inconsistencias: Inconsistencia[]): Promise<void> {
  await sql`delete from inconsistencias`;
  const filas = inconsistencias.map((i) => ({ fuente: i.fuente, referencia: i.referencia, motivo: i.motivo }));
  for (const lote of enLotes(filas, 1000)) {
    await sql`insert into inconsistencias ${sql(lote)}`;
  }
}

export async function crearCuentasPortalFaltantes(sql: Ejecutor): Promise<void> {
  await sql`insert into cuentas_portal (cliente_id) select id from clientes on conflict (cliente_id) do nothing`;
}

import type { Ejecutor } from "../conexion";

export interface FilaTopCliente {
  id: number;
  nombre: string;
  puntos_ganados: number;
  nivel: string;
}

export async function totalesGenerales(sql: Ejecutor) {
  const [fila] = await sql<{ clientes: number; en_riesgo: number; puntos: number }[]>`
    select count(*)::int as clientes, (count(*) filter (where en_riesgo))::int as en_riesgo,
      coalesce(sum(puntos_ganados), 0)::bigint as puntos
    from fidelizacion_clientes`;
  return fila;
}

export async function clientesPorNivel(sql: Ejecutor) {
  return sql<{ nivel: string; total: number }[]>`select nivel, count(*)::int as total from fidelizacion_clientes group by nivel`;
}

export async function topClientesPorPuntos(sql: Ejecutor, limite: number): Promise<FilaTopCliente[]> {
  return sql<FilaTopCliente[]>`
    select c.id, c.nombre, f.puntos_ganados, f.nivel
    from fidelizacion_clientes f join clientes c on c.id = f.cliente_id
    order by f.puntos_ganados desc, c.id limit ${limite}`;
}

export async function ultimaSincronizacionExitosa(sql: Ejecutor): Promise<Date | null> {
  const [fila] = await sql<{ fin: Date }[]>`select fin from sync_runs where estado = 'exitosa' order by id desc limit 1`;
  return fila?.fin ?? null;
}

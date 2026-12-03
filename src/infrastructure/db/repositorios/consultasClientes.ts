import type { Ejecutor } from "../conexion";

export interface FilaClienteLista {
  id: number;
  nombre: string;
  correo: string | null;
  nivel: string;
  puntos_ganados: number;
}

// El patrón ya viene con los comodines % y con los caracteres especiales escapados.
export async function buscarClientes(sql: Ejecutor, termino: string, patron: string, limite: number, desplazamiento: number) {
  return sql<FilaClienteLista[]>`
    select c.id, c.nombre, c.correo, f.nivel, f.puntos_ganados
    from clientes c join fidelizacion_clientes f on f.cliente_id = c.id
    where ${termino} = '' or c.nombre ilike ${patron} or c.correo ilike ${patron} or c.id::text = ${termino}
    order by c.nombre, c.id limit ${limite} offset ${desplazamiento}`;
}

export async function contarClientes(sql: Ejecutor, termino: string, patron: string): Promise<number> {
  const [fila] = await sql<{ total: number }[]>`
    select count(*)::int as total from clientes c
    where ${termino} = '' or c.nombre ilike ${patron} or c.correo ilike ${patron} or c.id::text = ${termino}`;
  return fila.total;
}

export interface FilaClienteDetalle {
  id: number;
  nombre: string;
  correo: string | null;
  telefono: string | null;
  nivel: string;
  puntos_ganados: number;
  gasto_12m: string;
  en_riesgo: boolean;
  dias_sin_actividad: number | null;
  estado_portal: "sin_acceso" | "pendiente_cambio" | "activa";
}

export async function buscarClienteDetalle(sql: Ejecutor, id: number): Promise<FilaClienteDetalle | undefined> {
  const [fila] = await sql<FilaClienteDetalle[]>`
    select c.id, c.nombre, c.correo, c.telefono, f.nivel, f.puntos_ganados, f.gasto_12m, f.en_riesgo, f.dias_sin_actividad,
      cp.estado as estado_portal
    from clientes c
    join fidelizacion_clientes f on f.cliente_id = c.id
    join cuentas_portal cp on cp.cliente_id = c.id
    where c.id = ${id}`;
  return fila;
}

export async function pedidosDeCliente(sql: Ejecutor, id: number) {
  return sql<{ id: number; estado: string; estado_pago: string | null; total: string | null; creado_en: Date }[]>`
    select id, estado, estado_pago, total, creado_en from pedidos where cliente_id = ${id} order by creado_en desc limit 50`;
}

export async function pagosDeCliente(sql: Ejecutor, id: number) {
  return sql<{ id: number; monto: string; moneda: string; estado: string; creado_en: Date }[]>`
    select id, monto, moneda, estado, coalesce(pagado_en, creado_en) as creado_en
    from pagos where cliente_id = ${id} order by coalesce(pagado_en, creado_en) desc limit 50`;
}

export async function clientesEnRiesgo(sql: Ejecutor) {
  return sql<{ id: number; nombre: string; nivel: string; puntos_ganados: number; dias_sin_actividad: number }[]>`
    select c.id, c.nombre, f.nivel, f.puntos_ganados, f.dias_sin_actividad
    from fidelizacion_clientes f join clientes c on c.id = f.cliente_id
    where f.en_riesgo order by f.dias_sin_actividad desc, c.id`;
}

export async function nombresDeClientes(sql: Ejecutor, ids: number[]) {
  if (ids.length === 0) return [];
  return sql<{ id: number; nombre: string; nivel: string }[]>`
    select c.id, c.nombre, f.nivel from clientes c join fidelizacion_clientes f on f.cliente_id = c.id where c.id in ${sql(ids)}`;
}

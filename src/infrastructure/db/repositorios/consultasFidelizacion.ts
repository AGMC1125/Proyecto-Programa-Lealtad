import type { Ejecutor } from "../conexion";

export interface FilaFidelizacion {
  cliente_id: number;
  puntos_ganados: number;
  gasto_12m: string;
  nivel: string;
  en_riesgo: boolean;
  dias_sin_actividad: number | null;
}

export interface FilaMovimiento {
  fecha: string;
  tipo: string;
  referencia: string;
  puntos: number;
}

export async function buscarFidelizacion(sql: Ejecutor, clienteId: number): Promise<FilaFidelizacion | undefined> {
  const [fila] = await sql<FilaFidelizacion[]>`select * from fidelizacion_clientes where cliente_id = ${clienteId}`;
  return fila;
}

export async function movimientosDeCliente(sql: Ejecutor, clienteId: number): Promise<FilaMovimiento[]> {
  return sql<FilaMovimiento[]>`
    select to_char(fecha, 'YYYY-MM-DD') as fecha, tipo, referencia, puntos
    from movimientos_puntos where cliente_id = ${clienteId} order by fecha, id`;
}

export async function listarClientesEnRiesgo(sql: Ejecutor) {
  return sql<{ cliente_id: number; dias_sin_actividad: number }[]>`
    select cliente_id, dias_sin_actividad from fidelizacion_clientes where en_riesgo order by cliente_id`;
}

export async function listarFechasDeNacimiento(sql: Ejecutor) {
  return sql<{ id: number; dob: string | null }[]>`select id, dob from clientes order by id`;
}

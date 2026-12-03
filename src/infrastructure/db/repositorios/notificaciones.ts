import type { TipoNotificacion } from "@/domain/notificaciones";
import type { Ejecutor } from "../conexion";

export interface FilaNotificacion {
  id: number;
  tipo: TipoNotificacion;
  mensaje: string;
  leida: boolean;
  creada_en: Date;
}

export async function crearNotificacion(sql: Ejecutor, clienteId: number, tipo: TipoNotificacion, mensaje: string): Promise<void> {
  await sql`insert into notificaciones (cliente_id, tipo, mensaje) values (${clienteId}, ${tipo}, ${mensaje})`;
}

export async function listarNotificaciones(sql: Ejecutor, clienteId: number, limite: number) {
  return sql<FilaNotificacion[]>`
    select id, tipo, mensaje, leida, creada_en from notificaciones
    where cliente_id = ${clienteId} order by id desc limit ${limite}`;
}

export async function contarNoLeidas(sql: Ejecutor, clienteId: number): Promise<number> {
  const [fila] = await sql<{ total: number }[]>`
    select count(*)::int as total from notificaciones where cliente_id = ${clienteId} and not leida`;
  return fila.total;
}

export async function marcarTodasComoLeidas(sql: Ejecutor, clienteId: number): Promise<void> {
  await sql`update notificaciones set leida = true where cliente_id = ${clienteId} and not leida`;
}

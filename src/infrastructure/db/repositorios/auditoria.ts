import type { Ejecutor } from "../conexion";

export async function registrarAuditoria(sql: Ejecutor, actor: string, accion: string, detalle?: string): Promise<void> {
  await sql`insert into auditoria (actor, accion, detalle) values (${actor}, ${accion}, ${detalle ?? null})`;
}

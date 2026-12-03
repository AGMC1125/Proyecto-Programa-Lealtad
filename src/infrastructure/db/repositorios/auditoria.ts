import type { Ejecutor } from "../conexion";

export interface FilaAuditoria {
  id: number;
  actor: string;
  accion: string;
  detalle: string | null;
  creado_en: Date;
}

export async function listarAuditoria(sql: Ejecutor, limite: number) {
  return sql<FilaAuditoria[]>`select id, actor, accion, detalle, creado_en from auditoria order by id desc limit ${limite}`;
}

export async function registrarAuditoria(sql: Ejecutor, actor: string, accion: string, detalle?: string): Promise<void> {
  await sql`insert into auditoria (actor, accion, detalle) values (${actor}, ${accion}, ${detalle ?? null})`;
}

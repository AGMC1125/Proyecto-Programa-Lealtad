import type { Ejecutor } from "../conexion";

export interface FilaCorrida {
  id: number;
  inicio: Date;
  fin: Date | null;
  requests: number;
  estado: "en_curso" | "exitosa" | "fallida";
  detalle: string | null;
}

export async function listarCorridas(sql: Ejecutor, limite: number) {
  return sql<FilaCorrida[]>`
    select id, inicio, fin, requests, estado, detalle from sync_runs order by id desc limit ${limite}`;
}

export interface FilaResumenInconsistencia {
  fuente: string;
  motivo: string;
  total: number;
}

export async function resumirInconsistencias(sql: Ejecutor) {
  return sql<FilaResumenInconsistencia[]>`
    select fuente, motivo, count(*)::int as total from inconsistencias group by fuente, motivo order by total desc, fuente, motivo`;
}

export interface FilaInconsistencia {
  id: number;
  fuente: string;
  referencia: string;
  motivo: string;
  detectado_en: Date;
}

export async function listarInconsistencias(sql: Ejecutor, limite: number) {
  return sql<FilaInconsistencia[]>`
    select id, fuente, referencia, motivo, detectado_en from inconsistencias order by id limit ${limite}`;
}

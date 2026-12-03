import type { Ejecutor } from "../conexion";

export async function crearApiToken(sql: Ejecutor, nombre: string, tokenHash: string, creadoPor: number): Promise<number> {
  const [fila] = await sql`insert into api_tokens (nombre, token_hash, creado_por) values (${nombre}, ${tokenHash}, ${creadoPor}) returning id`;
  return fila.id;
}

export interface FilaApiToken {
  id: number;
  nombre: string;
  creado_en: Date;
  revocado_en: Date | null;
}

export async function listarApiTokens(sql: Ejecutor) {
  return sql<FilaApiToken[]>`select id, nombre, creado_en, revocado_en from api_tokens order by id desc`;
}

export async function revocarApiToken(sql: Ejecutor, id: number): Promise<boolean> {
  const filas = await sql`update api_tokens set revocado_en = now() where id = ${id} and revocado_en is null returning id`;
  return filas.length > 0;
}

export async function existeApiTokenVigente(sql: Ejecutor, tokenHash: string): Promise<boolean> {
  const [fila] = await sql`select 1 as ok from api_tokens where token_hash = ${tokenHash} and revocado_en is null`;
  return Boolean(fila);
}

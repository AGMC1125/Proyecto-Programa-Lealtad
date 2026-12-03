import { obtenerSql } from "@/infrastructure/db/conexion";
import { crearApiToken, existeApiTokenVigente, listarApiTokens, revocarApiToken } from "@/infrastructure/db/repositorios/apiTokens";
import { registrarAuditoria } from "@/infrastructure/db/repositorios/auditoria";
import { noEncontrado } from "@/lib/errores";
import { crearToken, hashToken } from "@/lib/seguridad";

const PREFIJO = "lealtad_";

export const consultarTokens = () => listarApiTokens(obtenerSql());

// El token completo solo se devuelve aquí; después únicamente existe su hash.
export async function generarTokenApi(nombre: string, usuarioId: number, actor: string) {
  const token = PREFIJO + crearToken();
  const sql = obtenerSql();
  const id = await crearApiToken(sql, nombre, hashToken(token), usuarioId);
  await registrarAuditoria(sql, actor, "token_creado", nombre);
  return { id, nombre, token };
}

export async function revocarToken(id: number, actor: string): Promise<void> {
  const sql = obtenerSql();
  if (!(await revocarApiToken(sql, id))) throw noEncontrado("Token no encontrado o ya revocado");
  await registrarAuditoria(sql, actor, "token_revocado", String(id));
}

export async function validarTokenApi(encabezado: string | null): Promise<boolean> {
  const token = encabezado?.match(/^Bearer\s+(.+)$/i)?.[1];
  return token ? existeApiTokenVigente(obtenerSql(), hashToken(token)) : false;
}

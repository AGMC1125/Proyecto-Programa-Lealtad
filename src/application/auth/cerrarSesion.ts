import { obtenerSql } from "@/infrastructure/db/conexion";
import { borrarSesion } from "@/infrastructure/db/repositorios/sesiones";
import { hashToken } from "@/lib/seguridad";
import { borrarCookieDeSesion, leerTokenDeSesion } from "@/lib/sesion";

export async function cerrarSesion(): Promise<void> {
  const token = await leerTokenDeSesion();
  if (token) await borrarSesion(obtenerSql(), hashToken(token));
  await borrarCookieDeSesion();
}

import { cookies } from "next/headers";
import { obtenerSql } from "@/infrastructure/db/conexion";
import { buscarSesionDeUsuario } from "@/infrastructure/db/repositorios/sesiones";
import { noAutenticado, sinPermiso } from "./errores";
import { esPermiso, type Permiso } from "./permisos";
import { hashToken } from "./seguridad";

const NOMBRE_COOKIE = "sesion_lealtad";

export interface UsuarioActual {
  id: number;
  nombre: string;
  correo: string;
  rol: string;
  permisos: Permiso[];
}

export async function guardarCookieDeSesion(token: string, expiraEn: Date): Promise<void> {
  (await cookies()).set(NOMBRE_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    expires: expiraEn,
  });
}

export async function leerTokenDeSesion(): Promise<string | undefined> {
  return (await cookies()).get(NOMBRE_COOKIE)?.value;
}

export async function borrarCookieDeSesion(): Promise<void> {
  (await cookies()).delete(NOMBRE_COOKIE);
}

export async function obtenerUsuarioActual(): Promise<UsuarioActual | null> {
  const token = await leerTokenDeSesion();
  if (!token) return null;
  const sesion = await buscarSesionDeUsuario(obtenerSql(), hashToken(token));
  if (!sesion) return null;
  return {
    id: sesion.usuario_id,
    nombre: sesion.nombre,
    correo: sesion.correo,
    rol: sesion.rol,
    permisos: sesion.permisos.filter(esPermiso),
  };
}

// 401 si no hay sesión válida; 403 si la hay pero falta el permiso. Siempre se valida en el servidor.
export async function exigirPermiso(permiso: Permiso): Promise<UsuarioActual> {
  const usuario = await obtenerUsuarioActual();
  if (!usuario) throw noAutenticado();
  if (!usuario.permisos.includes(permiso)) throw sinPermiso();
  return usuario;
}

export async function exigirSesion(): Promise<UsuarioActual> {
  const usuario = await obtenerUsuarioActual();
  if (!usuario) throw noAutenticado();
  return usuario;
}

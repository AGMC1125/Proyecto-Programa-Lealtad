import { cache } from "react";
import { redirect } from "next/navigation";
import { obtenerUsuarioActual, type UsuarioActual } from "./sesion";
import type { Permiso } from "./permisos";

// Una sola consulta de sesión por petición, aunque la pidan el marco y la página.
export const usuarioDePagina = cache(obtenerUsuarioActual);

export async function requerirUsuario(): Promise<UsuarioActual> {
  const usuario = await usuarioDePagina();
  if (!usuario) redirect("/login");
  return usuario;
}

export const tienePermiso = (usuario: UsuarioActual, permiso: Permiso) => usuario.permisos.includes(permiso);

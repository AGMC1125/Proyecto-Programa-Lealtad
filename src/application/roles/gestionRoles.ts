import { obtenerSql } from "@/infrastructure/db/conexion";
import { registrarAuditoria } from "@/infrastructure/db/repositorios/auditoria";
import {
  buscarRol,
  crearRol,
  eliminarRol,
  listarRoles,
  reemplazarPermisos,
  renombrarRol,
} from "@/infrastructure/db/repositorios/roles";
import { conflicto, noEncontrado } from "@/lib/errores";
import type { Permiso } from "@/lib/permisos";
import { verificarQuedaAdministrador } from "../usuarios/administradores";

export const consultarRoles = () => listarRoles(obtenerSql());

async function verificarNombreLibre(nombre: string, idActual?: number): Promise<void> {
  const repetido = (await listarRoles(obtenerSql())).some((rol) => rol.nombre.toLowerCase() === nombre.toLowerCase() && rol.id !== idActual);
  if (repetido) throw conflicto("Ya existe un rol con ese nombre");
}

export async function altaDeRol(nombre: string, permisos: Permiso[], actor: string): Promise<{ id: number }> {
  await verificarNombreLibre(nombre);
  return obtenerSql().begin(async (tx) => {
    const id = await crearRol(tx, nombre);
    await reemplazarPermisos(tx, id, permisos);
    await registrarAuditoria(tx, actor, "rol_creado", nombre);
    return { id };
  });
}

export async function modificarRol(id: number, cambios: { nombre?: string; permisos?: Permiso[] }, actor: string): Promise<void> {
  const rol = await buscarRol(obtenerSql(), id);
  if (!rol) throw noEncontrado("Rol no encontrado");
  if (cambios.nombre !== undefined) await verificarNombreLibre(cambios.nombre, id);

  await obtenerSql().begin(async (tx) => {
    if (cambios.nombre !== undefined) await renombrarRol(tx, id, cambios.nombre);
    if (cambios.permisos !== undefined) await reemplazarPermisos(tx, id, cambios.permisos);
    await verificarQuedaAdministrador(tx);
    await registrarAuditoria(tx, actor, "rol_modificado", rol.nombre);
  });
}

export async function bajaDeRol(id: number, actor: string): Promise<void> {
  const rol = await buscarRol(obtenerSql(), id);
  if (!rol) throw noEncontrado("Rol no encontrado");
  if (rol.es_sistema) throw conflicto("Los roles iniciales no se pueden eliminar");
  if (rol.usuarios > 0) throw conflicto("El rol tiene usuarios asignados; reasígnalos antes de eliminarlo");

  await obtenerSql().begin(async (tx) => {
    await eliminarRol(tx, id);
    await registrarAuditoria(tx, actor, "rol_eliminado", rol.nombre);
  });
}

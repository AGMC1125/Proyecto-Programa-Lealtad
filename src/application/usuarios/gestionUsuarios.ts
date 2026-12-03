import { obtenerSql } from "@/infrastructure/db/conexion";
import { registrarAuditoria } from "@/infrastructure/db/repositorios/auditoria";
import { buscarRol } from "@/infrastructure/db/repositorios/roles";
import { borrarSesionesDeUsuario } from "@/infrastructure/db/repositorios/sesiones";
import {
  actualizarUsuario,
  buscarUsuarioPorCorreo,
  buscarUsuarioPorId,
  crearUsuario,
  listarUsuarios,
} from "@/infrastructure/db/repositorios/usuarios";
import { conflicto, noEncontrado, solicitudInvalida } from "@/lib/errores";
import { cifrarPassword } from "@/lib/seguridad";
import { verificarQuedaAdministrador } from "./administradores";

export const consultarUsuarios = () => listarUsuarios(obtenerSql());

export async function altaDeUsuario(
  datos: { nombre: string; correo: string; password: string; rolId: number },
  actor: string,
): Promise<{ id: number }> {
  const sql = obtenerSql();
  if (await buscarUsuarioPorCorreo(sql, datos.correo)) throw conflicto("Ya existe un usuario con ese correo");
  if (!(await buscarRol(sql, datos.rolId))) throw solicitudInvalida("El rol indicado no existe");

  const id = await crearUsuario(sql, { ...datos, passwordHash: await cifrarPassword(datos.password) });
  await registrarAuditoria(sql, actor, "usuario_creado", datos.correo);
  return { id };
}

export interface CambiosDeUsuario {
  nombre?: string;
  rolId?: number;
  activo?: boolean;
  password?: string;
}

export async function modificarUsuario(id: number, cambios: CambiosDeUsuario, actor: string): Promise<void> {
  const sql = obtenerSql();
  const usuario = await buscarUsuarioPorId(sql, id);
  if (!usuario) throw noEncontrado("Usuario no encontrado");
  if (cambios.rolId !== undefined && !(await buscarRol(sql, cambios.rolId))) throw solicitudInvalida("El rol indicado no existe");

  const campos: Record<string, unknown> = {};
  if (cambios.nombre !== undefined) campos.nombre = cambios.nombre;
  if (cambios.rolId !== undefined) campos.rol_id = cambios.rolId;
  if (cambios.activo !== undefined) campos.activo = cambios.activo;
  if (cambios.password !== undefined) {
    Object.assign(campos, { password_hash: await cifrarPassword(cambios.password), intentos_fallidos: 0, bloqueado_hasta: null });
  }

  if (Object.keys(campos).length === 0) throw solicitudInvalida("No se indicó ningún cambio");

  await sql.begin(async (tx) => {
    await actualizarUsuario(tx, id, campos);
    await verificarQuedaAdministrador(tx);
    // Si cambian su rol, estado o contraseña, las sesiones abiertas dejan de valer.
    if (cambios.activo === false || cambios.rolId !== undefined || cambios.password !== undefined) {
      await borrarSesionesDeUsuario(tx, id);
    }
    await registrarAuditoria(tx, actor, "usuario_modificado", `${usuario.correo}: ${Object.keys(cambios).join(", ")}`);
  });
}

import type { Ejecutor } from "../conexion";

export interface FilaUsuario {
  id: number;
  nombre: string;
  correo: string;
  password_hash: string;
  rol_id: number;
  activo: boolean;
  intentos_fallidos: number;
  bloqueado_hasta: Date | null;
}

export async function buscarUsuarioPorCorreo(sql: Ejecutor, correo: string): Promise<FilaUsuario | undefined> {
  const [fila] = await sql<FilaUsuario[]>`select * from usuarios where correo = ${correo}`;
  return fila;
}

export async function buscarUsuarioPorId(sql: Ejecutor, id: number): Promise<FilaUsuario | undefined> {
  const [fila] = await sql<FilaUsuario[]>`select * from usuarios where id = ${id}`;
  return fila;
}

export interface FilaUsuarioLista {
  id: number;
  nombre: string;
  correo: string;
  activo: boolean;
  rol_id: number;
  rol: string;
  creado_en: Date;
}

export async function listarUsuarios(sql: Ejecutor) {
  return sql<FilaUsuarioLista[]>`
    select u.id, u.nombre, u.correo, u.activo, u.rol_id, r.nombre as rol, u.creado_en
    from usuarios u join roles r on r.id = u.rol_id order by u.id`;
}

export async function crearUsuario(
  sql: Ejecutor,
  datos: { nombre: string; correo: string; passwordHash: string; rolId: number },
): Promise<number> {
  const [fila] = await sql`
    insert into usuarios (nombre, correo, password_hash, rol_id)
    values (${datos.nombre}, ${datos.correo}, ${datos.passwordHash}, ${datos.rolId}) returning id`;
  return fila.id;
}

export async function actualizarUsuario(sql: Ejecutor, id: number, campos: Record<string, unknown>): Promise<void> {
  if (Object.keys(campos).length === 0) return;
  await sql`update usuarios set ${sql(campos, ...Object.keys(campos))} where id = ${id}`;
}

// A los 5 fallos seguidos bloquea la cuenta 30 segundos.
export async function registrarFalloDeLogin(sql: Ejecutor, id: number): Promise<void> {
  await sql`
    update usuarios set intentos_fallidos = intentos_fallidos + 1,
      bloqueado_hasta = case when intentos_fallidos + 1 >= 5 then now() + interval '30 seconds' else bloqueado_hasta end
    where id = ${id}`;
}

export async function limpiarFallosDeLogin(sql: Ejecutor, id: number): Promise<void> {
  await sql`update usuarios set intentos_fallidos = 0, bloqueado_hasta = null where id = ${id}`;
}

// Administrador = usuario activo cuyo rol tiene el permiso de gestionar usuarios.
export async function contarAdministradoresActivos(sql: Ejecutor): Promise<number> {
  const [fila] = await sql`
    select count(*)::int as total from usuarios u
    where u.activo and exists (
      select 1 from rol_permisos rp where rp.rol_id = u.rol_id and rp.permiso = 'gestionar_usuarios')`;
  return fila.total;
}

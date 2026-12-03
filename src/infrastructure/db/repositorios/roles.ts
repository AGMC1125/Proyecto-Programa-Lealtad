import type { Ejecutor } from "../conexion";

export interface FilaRol {
  id: number;
  nombre: string;
  es_sistema: boolean;
  permisos: string[];
  usuarios: number;
}

export async function listarRoles(sql: Ejecutor): Promise<FilaRol[]> {
  return sql<FilaRol[]>`
    select r.id, r.nombre, r.es_sistema,
      coalesce((select array_agg(permiso order by permiso) from rol_permisos where rol_id = r.id), '{}') as permisos,
      (select count(*)::int from usuarios where rol_id = r.id) as usuarios
    from roles r order by r.id`;
}

export async function buscarRol(sql: Ejecutor, id: number): Promise<FilaRol | undefined> {
  return (await listarRoles(sql)).find((rol) => rol.id === id);
}

export async function crearRol(sql: Ejecutor, nombre: string): Promise<number> {
  const [fila] = await sql`insert into roles (nombre) values (${nombre}) returning id`;
  return fila.id;
}

export async function renombrarRol(sql: Ejecutor, id: number, nombre: string): Promise<void> {
  await sql`update roles set nombre = ${nombre} where id = ${id}`;
}

export async function reemplazarPermisos(sql: Ejecutor, rolId: number, permisos: string[]): Promise<void> {
  await sql`delete from rol_permisos where rol_id = ${rolId}`;
  if (permisos.length === 0) return;
  await sql`insert into rol_permisos ${sql(permisos.map((permiso) => ({ rol_id: rolId, permiso })))}`;
}

export async function eliminarRol(sql: Ejecutor, id: number): Promise<void> {
  await sql`delete from rol_permisos where rol_id = ${id}`;
  await sql`delete from roles where id = ${id}`;
}

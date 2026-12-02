import type { Ejecutor } from "../conexion";

export interface SesionDeUsuario {
  usuario_id: number;
  nombre: string;
  correo: string;
  rol: string;
  permisos: string[];
}

export async function crearSesionDeUsuario(sql: Ejecutor, tokenHash: string, usuarioId: number, expiraEn: Date) {
  await sql`delete from sesiones where expira_en < now()`;
  await sql`insert into sesiones (token_hash, tipo, usuario_id, expira_en) values (${tokenHash}, 'usuario', ${usuarioId}, ${expiraEn})`;
}

export async function buscarSesionDeUsuario(sql: Ejecutor, tokenHash: string): Promise<SesionDeUsuario | undefined> {
  const [fila] = await sql<SesionDeUsuario[]>`
    select u.id as usuario_id, u.nombre, u.correo, r.nombre as rol,
      coalesce(array_agg(rp.permiso) filter (where rp.permiso is not null), '{}') as permisos
    from sesiones s
    join usuarios u on u.id = s.usuario_id
    join roles r on r.id = u.rol_id
    left join rol_permisos rp on rp.rol_id = r.id
    where s.token_hash = ${tokenHash} and s.tipo = 'usuario' and s.expira_en > now() and u.activo
    group by u.id, r.id`;
  return fila;
}

export async function borrarSesion(sql: Ejecutor, tokenHash: string): Promise<void> {
  await sql`delete from sesiones where token_hash = ${tokenHash}`;
}

export async function borrarSesionesDeUsuario(sql: Ejecutor, usuarioId: number): Promise<void> {
  await sql`delete from sesiones where usuario_id = ${usuarioId}`;
}

import type { Ejecutor } from "../conexion";

export interface SesionDeCliente {
  cliente_id: number;
  nombre: string;
  correo: string;
  estado: "pendiente_cambio" | "activa";
}

export async function crearSesionDeCliente(sql: Ejecutor, tokenHash: string, clienteId: number, expiraEn: Date) {
  await sql`delete from sesiones where expira_en < now()`;
  await sql`insert into sesiones (token_hash, tipo, cliente_id, expira_en) values (${tokenHash}, 'cliente', ${clienteId}, ${expiraEn})`;
}

export async function buscarSesionDeCliente(sql: Ejecutor, tokenHash: string): Promise<SesionDeCliente | undefined> {
  const [fila] = await sql<SesionDeCliente[]>`
    select s.cliente_id, c.nombre, c.correo, cp.estado
    from sesiones s
    join cuentas_portal cp on cp.cliente_id = s.cliente_id
    join clientes c on c.id = s.cliente_id
    where s.token_hash = ${tokenHash} and s.tipo = 'cliente' and s.expira_en > now() and cp.estado <> 'sin_acceso'`;
  return fila;
}

export async function borrarSesionesDeCliente(sql: Ejecutor, clienteId: number): Promise<void> {
  await sql`delete from sesiones where cliente_id = ${clienteId}`;
}

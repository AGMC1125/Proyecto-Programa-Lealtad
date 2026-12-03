import type { Ejecutor } from "../conexion";

export interface CuentaConCliente {
  cliente_id: number;
  nombre: string;
  correo: string;
  estado: "sin_acceso" | "pendiente_cambio" | "activa";
  password_hash: string | null;
  intentos_fallidos: number;
  bloqueado_hasta: Date | null;
}

export async function buscarCuentaPorCorreo(sql: Ejecutor, correo: string): Promise<CuentaConCliente | undefined> {
  const [fila] = await sql<CuentaConCliente[]>`
    select cp.cliente_id, c.nombre, c.correo, cp.estado, cp.password_hash, cp.intentos_fallidos, cp.bloqueado_hasta
    from cuentas_portal cp join clientes c on c.id = cp.cliente_id
    where lower(c.correo) = ${correo}`;
  return fila;
}

export async function buscarCuentaPorClienteId(sql: Ejecutor, clienteId: number): Promise<CuentaConCliente | undefined> {
  const [fila] = await sql<CuentaConCliente[]>`
    select cp.cliente_id, c.nombre, c.correo, cp.estado, cp.password_hash, cp.intentos_fallidos, cp.bloqueado_hasta
    from cuentas_portal cp join clientes c on c.id = cp.cliente_id
    where cp.cliente_id = ${clienteId}`;
  return fila;
}

// Generar o restablecer acceso: la contraseña anterior deja de servir porque se reemplaza el hash.
export async function guardarAccesoTemporal(sql: Ejecutor, clienteId: number, passwordHash: string): Promise<void> {
  await sql`
    update cuentas_portal set estado = 'pendiente_cambio', password_hash = ${passwordHash}, acceso_generado_en = now(),
      intentos_fallidos = 0, bloqueado_hasta = null
    where cliente_id = ${clienteId}`;
}

export async function guardarPasswordDefinitiva(sql: Ejecutor, clienteId: number, passwordHash: string): Promise<void> {
  await sql`update cuentas_portal set estado = 'activa', password_hash = ${passwordHash} where cliente_id = ${clienteId}`;
}

// A los 5 fallos seguidos bloquea la cuenta 30 segundos.
export async function registrarFalloDeLoginCliente(sql: Ejecutor, clienteId: number): Promise<void> {
  await sql`
    update cuentas_portal set intentos_fallidos = intentos_fallidos + 1,
      bloqueado_hasta = case when intentos_fallidos + 1 >= 5 then now() + interval '30 seconds' else bloqueado_hasta end
    where cliente_id = ${clienteId}`;
}

export async function limpiarFallosDeLoginCliente(sql: Ejecutor, clienteId: number): Promise<void> {
  await sql`update cuentas_portal set intentos_fallidos = 0, bloqueado_hasta = null where cliente_id = ${clienteId}`;
}

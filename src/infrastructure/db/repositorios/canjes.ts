import type { Nivel } from "@/domain/constantes";
import type { Ejecutor } from "../conexion";

export interface RecompensaFila {
  id: number;
  nombre: string;
  tipo: "producto" | "descuento";
  puntos: number;
  stock: number | null;
  nivel_minimo: Nivel;
  limite_por_cliente: number | null;
  activo: boolean;
  vigencia_dias: number | null;
}

export interface CanjeFila {
  id: number;
  cliente_id: number;
  recompensa_id: number;
  recompensa: string;
  puntos: number;
  estado: "pendiente" | "entregado" | "cancelado";
  cupon_id: number | null;
  cupon_estado: string | null;
  cupon_vence_en: Date | null;
}

// Bloquear primero al cliente y después la recompensa, siempre en ese orden, evita bloqueos cruzados.
export async function bloquearCliente(sql: Ejecutor, clienteId: number): Promise<boolean> {
  const filas = await sql`select id from clientes where id = ${clienteId} for update`;
  return filas.length > 0;
}

export async function bloquearRecompensa(sql: Ejecutor, id: number): Promise<RecompensaFila | null> {
  const [fila] = await sql<RecompensaFila[]>`
    select id, nombre, tipo, puntos, stock, nivel_minimo, limite_por_cliente, activo, vigencia_dias
    from recompensas where id = ${id} for update`;
  return fila ?? null;
}

export async function saldoDePuntos(sql: Ejecutor, clienteId: number): Promise<number> {
  const [fila] = await sql<{ saldo: number }[]>`
    select coalesce(sum(puntos), 0)::int as saldo from movimientos_puntos where cliente_id = ${clienteId}`;
  return fila.saldo;
}

export async function nivelDelCliente(sql: Ejecutor, clienteId: number): Promise<Nivel> {
  const [fila] = await sql<{ nivel: Nivel }[]>`select nivel from fidelizacion_clientes where cliente_id = ${clienteId}`;
  return fila?.nivel ?? "Bronce";
}

export async function contarCanjesNoCancelados(sql: Ejecutor, clienteId: number, recompensaId: number): Promise<number> {
  const [fila] = await sql<{ total: number }[]>`
    select count(*)::int as total from canjes
    where cliente_id = ${clienteId} and recompensa_id = ${recompensaId} and estado <> 'cancelado'`;
  return fila.total;
}

export async function ajustarStock(sql: Ejecutor, recompensaId: number, cambio: number): Promise<void> {
  await sql`update recompensas set stock = stock + ${cambio} where id = ${recompensaId} and stock is not null`;
}

export async function insertarCanje(sql: Ejecutor, clienteId: number, recompensaId: number, puntos: number): Promise<number> {
  const [fila] = await sql<{ id: number }[]>`
    insert into canjes (cliente_id, recompensa_id, puntos) values (${clienteId}, ${recompensaId}, ${puntos}) returning id`;
  return fila.id;
}

// La fecha del movimiento es el día actual en hora de México.
export async function insertarMovimiento(
  sql: Ejecutor,
  datos: { clienteId: number; tipo: "canje" | "devolucion"; canjeId: number; puntos: number },
): Promise<void> {
  await sql`
    insert into movimientos_puntos (cliente_id, fecha, tipo, referencia, puntos)
    values (${datos.clienteId}, (now() at time zone 'America/Mexico_City')::date, ${datos.tipo}, ${`canje-${datos.canjeId}`}, ${datos.puntos})`;
}

export async function insertarCupon(sql: Ejecutor, canjeId: number, codigo: string, venceEn: Date): Promise<void> {
  await sql`insert into cupones (canje_id, codigo, vence_en) values (${canjeId}, ${codigo}, ${venceEn})`;
}

export async function buscarCanje(sql: Ejecutor, id: number): Promise<{ cliente_id: number } | null> {
  const [fila] = await sql<{ cliente_id: number }[]>`select cliente_id from canjes where id = ${id}`;
  return fila ?? null;
}

export async function bloquearCanje(sql: Ejecutor, id: number): Promise<CanjeFila | null> {
  const [fila] = await sql<CanjeFila[]>`
    select c.id, c.cliente_id, c.recompensa_id, r.nombre as recompensa, c.puntos, c.estado,
           cu.id as cupon_id, cu.estado as cupon_estado, cu.vence_en as cupon_vence_en
    from canjes c
    join recompensas r on r.id = c.recompensa_id
    left join cupones cu on cu.canje_id = c.id
    where c.id = ${id} for update of c`;
  return fila ?? null;
}

export async function cancelarCanjeYCupon(sql: Ejecutor, canjeId: number): Promise<void> {
  await sql`update canjes set estado = 'cancelado', cancelado_en = now() where id = ${canjeId}`;
  await sql`update cupones set estado = 'cancelado' where canje_id = ${canjeId}`;
}

export async function marcarCanjeEntregado(sql: Ejecutor, canjeId: number): Promise<void> {
  await sql`update canjes set estado = 'entregado', entregado_en = now() where id = ${canjeId}`;
}

export async function marcarCuponUsado(sql: Ejecutor, canjeId: number): Promise<void> {
  await sql`update cupones set estado = 'usado', usado_en = now() where canje_id = ${canjeId}`;
}

import { motivoNoCancelable } from "@/domain/canje";
import { mensajeCanjeCancelado, mensajeCanjeEntregado } from "@/domain/notificaciones";
import { obtenerSql } from "@/infrastructure/db/conexion";
import { registrarAuditoria } from "@/infrastructure/db/repositorios/auditoria";
import {
  ajustarStock,
  bloquearCanje,
  bloquearCliente,
  bloquearRecompensa,
  buscarCanje,
  cancelarCanjeYCupon,
  insertarMovimiento,
  marcarCanjeEntregado,
  marcarCuponUsado,
} from "@/infrastructure/db/repositorios/canjes";
import { crearNotificacion } from "@/infrastructure/db/repositorios/notificaciones";
import { conflicto, noEncontrado } from "@/lib/errores";

// Con clienteId (portal) solo se alcanzan canjes propios; sin él (panel) se alcanzan todos.
export async function cancelarCanje(canjeId: number, actor: string, clienteId?: number): Promise<void> {
  const sql = obtenerSql();
  const previo = await buscarCanje(sql, canjeId);
  if (!previo || (clienteId !== undefined && previo.cliente_id !== clienteId)) throw noEncontrado("Canje no encontrado");

  await sql.begin(async (tx) => {
    await bloquearCliente(tx, previo.cliente_id);
    const canje = await bloquearCanje(tx, canjeId);
    if (!canje) throw noEncontrado("Canje no encontrado");

    const cupon = canje.cupon_id ? { estado: canje.cupon_estado ?? "", venceEn: canje.cupon_vence_en ?? new Date(0) } : null;
    const motivo = motivoNoCancelable(canje.estado, cupon, new Date());
    if (motivo) throw conflicto(motivo);

    await cancelarCanjeYCupon(tx, canjeId);
    await bloquearRecompensa(tx, canje.recompensa_id);
    await ajustarStock(tx, canje.recompensa_id, 1);
    await insertarMovimiento(tx, { clienteId: canje.cliente_id, tipo: "devolucion", canjeId, puntos: canje.puntos });
    // Si el propio cliente cancela, ya lo sabe; solo se avisa cuando cancela el equipo.
    if (clienteId === undefined) await crearNotificacion(tx, canje.cliente_id, "canje_cancelado", mensajeCanjeCancelado(canje.recompensa, canje.puntos));
    await registrarAuditoria(tx, actor, "canje_cancelado", `canje ${canjeId}`);
  });
}

export async function entregarCanje(canjeId: number, actor: string): Promise<void> {
  await obtenerSql().begin(async (tx) => {
    const canje = await bloquearCanje(tx, canjeId);
    if (!canje) throw noEncontrado("Canje no encontrado");
    if (canje.cupon_id) throw conflicto("Los canjes con cupón se aplican, no se entregan");
    if (canje.estado !== "pendiente") throw conflicto("Solo se pueden entregar canjes pendientes");

    await marcarCanjeEntregado(tx, canjeId);
    await crearNotificacion(tx, canje.cliente_id, "canje_entregado", mensajeCanjeEntregado(canje.recompensa, false));
    await registrarAuditoria(tx, actor, "canje_entregado", `canje ${canjeId}`);
  });
}

export async function aplicarCupon(canjeId: number, actor: string): Promise<void> {
  await obtenerSql().begin(async (tx) => {
    const canje = await bloquearCanje(tx, canjeId);
    if (!canje) throw noEncontrado("Canje no encontrado");
    if (!canje.cupon_id) throw conflicto("Este canje no tiene cupón");
    if (canje.estado !== "pendiente" || canje.cupon_estado !== "vigente") throw conflicto("El cupón ya no está vigente");
    if ((canje.cupon_vence_en ?? new Date(0)) <= new Date()) throw conflicto("El cupón venció");

    await marcarCuponUsado(tx, canjeId);
    await marcarCanjeEntregado(tx, canjeId);
    await crearNotificacion(tx, canje.cliente_id, "canje_entregado", mensajeCanjeEntregado(canje.recompensa, true));
    await registrarAuditoria(tx, actor, "cupon_aplicado", `canje ${canjeId}`);
  });
}

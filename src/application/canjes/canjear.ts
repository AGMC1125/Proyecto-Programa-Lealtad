import { motivoDeRechazo } from "@/domain/canje";
import { mensajeCanjeRegistrado } from "@/domain/notificaciones";
import { obtenerSql } from "@/infrastructure/db/conexion";
import {
  ajustarStock,
  bloquearCliente,
  bloquearRecompensa,
  contarCanjesNoCancelados,
  insertarCanje,
  insertarCupon,
  insertarMovimiento,
  nivelDelCliente,
  saldoDePuntos,
} from "@/infrastructure/db/repositorios/canjes";
import { registrarAuditoria } from "@/infrastructure/db/repositorios/auditoria";
import { crearNotificacion } from "@/infrastructure/db/repositorios/notificaciones";
import { crearCodigoCupon } from "@/lib/codigoCupon";
import { conflicto, noEncontrado } from "@/lib/errores";

const MS_POR_DIA = 86_400_000;

export interface ResultadoCanje {
  canjeId: number;
  cuponCodigo: string | null;
}

// Todo o nada: si cualquier paso falla, la transacción se revierte y no cambia ni el saldo ni el stock.
export function canjearRecompensa(clienteId: number, recompensaId: number): Promise<ResultadoCanje> {
  return obtenerSql().begin(async (tx) => {
    // El bloqueo del cliente evita que dos canjes suyos gasten el mismo saldo; el de la recompensa, que se venda dos veces la última unidad.
    if (!(await bloquearCliente(tx, clienteId))) throw noEncontrado("Cliente no encontrado");
    const recompensa = await bloquearRecompensa(tx, recompensaId);
    if (!recompensa) throw noEncontrado("Recompensa no encontrada");

    const motivo = motivoDeRechazo(
      {
        activo: recompensa.activo,
        stock: recompensa.stock,
        puntos: recompensa.puntos,
        nivelMinimo: recompensa.nivel_minimo,
        limitePorCliente: recompensa.limite_por_cliente,
      },
      {
        nivel: await nivelDelCliente(tx, clienteId),
        saldo: await saldoDePuntos(tx, clienteId),
        canjesPrevios: await contarCanjesNoCancelados(tx, clienteId, recompensaId),
      },
    );
    if (motivo) throw conflicto(motivo);

    const canjeId = await insertarCanje(tx, clienteId, recompensaId, recompensa.puntos);
    await ajustarStock(tx, recompensaId, -1);
    await insertarMovimiento(tx, { clienteId, tipo: "canje", canjeId, puntos: -recompensa.puntos });

    let cuponCodigo: string | null = null;
    if (recompensa.tipo === "descuento") {
      if (recompensa.vigencia_dias === null) throw conflicto("La recompensa de descuento no tiene vigencia configurada");
      cuponCodigo = crearCodigoCupon();
      await insertarCupon(tx, canjeId, cuponCodigo, new Date(Date.now() + recompensa.vigencia_dias * MS_POR_DIA));
    }
    await crearNotificacion(tx, clienteId, "canje_registrado", mensajeCanjeRegistrado(recompensa.nombre, cuponCodigo));
    await registrarAuditoria(tx, `cliente:${clienteId}`, "canje_registrado", `canje ${canjeId}`);
    return { canjeId, cuponCodigo };
  });
}

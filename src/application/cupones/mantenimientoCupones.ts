import { DIAS_AVISO_VENCIMIENTO, mensajeCuponPorVencer } from "@/domain/notificaciones";
import type { Ejecutor } from "@/infrastructure/db/conexion";
import { cuponesPorVencerSinAviso, marcarCuponesVencidos } from "@/infrastructure/db/repositorios/cupones";
import { crearNotificacion } from "@/infrastructure/db/repositorios/notificaciones";
import { formatoFechaHora } from "@/lib/formato";

// Se ejecuta en cada sincronización: guarda como vencidos los cupones que ya pasaron su fecha y avisa de los próximos a vencer.
export async function mantenerCupones(sql: Ejecutor): Promise<void> {
  await marcarCuponesVencidos(sql);
  for (const cupon of await cuponesPorVencerSinAviso(sql, DIAS_AVISO_VENCIMIENTO)) {
    const mensaje = mensajeCuponPorVencer(cupon.codigo, cupon.recompensa, formatoFechaHora(cupon.vence_en));
    await crearNotificacion(sql, cupon.cliente_id, "cupon_por_vencer", mensaje);
  }
}

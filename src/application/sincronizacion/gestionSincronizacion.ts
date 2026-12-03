import { obtenerSql } from "@/infrastructure/db/conexion";
import { registrarAuditoria } from "@/infrastructure/db/repositorios/auditoria";
import { listarCorridas, listarInconsistencias, resumirInconsistencias } from "@/infrastructure/db/repositorios/consultasSincronizacion";
import { conflicto } from "@/lib/errores";
import { SincronizacionEnCurso, sincronizar, type ResumenSincronizacion } from "../sincronizar";

const CORRIDAS_A_MOSTRAR = 20;
const INCONSISTENCIAS_A_MOSTRAR = 100;

export async function sincronizarManualmente(actor: string): Promise<ResumenSincronizacion> {
  try {
    const resumen = await sincronizar();
    await registrarAuditoria(obtenerSql(), actor, "sincronizacion_manual", `${resumen.clientes} clientes`);
    return resumen;
  } catch (error) {
    if (error instanceof SincronizacionEnCurso) throw conflicto(error.message);
    throw error;
  }
}

// La corrida del cron no tiene usuario: queda registrada a nombre del sistema.
export async function sincronizarProgramada(): Promise<ResumenSincronizacion> {
  const resumen = await sincronizar();
  await registrarAuditoria(obtenerSql(), "sistema", "sincronizacion_programada", `${resumen.clientes} clientes`);
  return resumen;
}

export async function datosDeSincronizacion() {
  const sql = obtenerSql();
  const [corridas, resumen, inconsistencias] = await Promise.all([
    listarCorridas(sql, CORRIDAS_A_MOSTRAR),
    resumirInconsistencias(sql),
    listarInconsistencias(sql, INCONSISTENCIAS_A_MOSTRAR),
  ]);
  return { corridas, resumen, inconsistencias, totalInconsistencias: resumen.reduce((suma, fila) => suma + fila.total, 0) };
}

import { motivoDeRechazo } from "@/domain/canje";
import { faltanteParaSiguienteNivel } from "@/domain/nivel";
import { obtenerSql } from "@/infrastructure/db/conexion";
import { saldoDePuntos } from "@/infrastructure/db/repositorios/canjes";
import {
  canjesDelCliente,
  catalogoParaCliente,
  datosDeFidelizacion,
  historialDePuntos,
} from "@/infrastructure/db/repositorios/consultasPortal";

const aNumero = (valor: string | null) => (valor === null ? null : Number(valor));

export async function resumenDelCliente(clienteId: number) {
  const sql = obtenerSql();
  const [fidelizacion, puntosDisponibles, historial] = await Promise.all([
    datosDeFidelizacion(sql, clienteId),
    saldoDePuntos(sql, clienteId),
    historialDePuntos(sql, clienteId),
  ]);
  const gastoCentavos = Math.round(Number(fidelizacion?.gasto_12m ?? 0) * 100);
  const siguiente = faltanteParaSiguienteNivel(gastoCentavos);
  return {
    nivel: fidelizacion?.nivel ?? "Bronce",
    puntosGanados: fidelizacion?.puntos_ganados ?? 0,
    puntosDisponibles,
    siguienteNivel: siguiente ? { nivel: siguiente.siguiente, faltanteMxn: siguiente.faltanteCentavos / 100 } : null,
    historial,
  };
}

// Cada recompensa trae el motivo por el que el cliente aún no puede canjearla, para mostrarlo en pantalla.
export async function catalogoDelCliente(clienteId: number) {
  const sql = obtenerSql();
  const [recompensas, saldo, fidelizacion] = await Promise.all([
    catalogoParaCliente(sql, clienteId),
    saldoDePuntos(sql, clienteId),
    datosDeFidelizacion(sql, clienteId),
  ]);
  const nivel = fidelizacion?.nivel ?? "Bronce";
  return recompensas.map((r) => ({
    id: r.id,
    tipo: r.tipo,
    nombre: r.nombre,
    descripcion: r.descripcion,
    fotoUrl: r.foto_url,
    puntos: r.puntos,
    stock: r.stock,
    nivelMinimo: r.nivel_minimo,
    descuentoTipo: r.descuento_tipo,
    descuentoValor: aNumero(r.descuento_valor),
    compraMinima: aNumero(r.compra_minima),
    vigenciaDias: r.vigencia_dias,
    motivoNoDisponible: motivoDeRechazo(
      { activo: true, stock: r.stock, puntos: r.puntos, nivelMinimo: r.nivel_minimo, limitePorCliente: r.limite_por_cliente },
      { nivel, saldo, canjesPrevios: r.canjes_previos },
    ),
  }));
}

export const canjesYCuponesDelCliente = (clienteId: number) => canjesDelCliente(obtenerSql(), clienteId);

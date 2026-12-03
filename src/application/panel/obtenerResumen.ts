import { FECHA_CORTE } from "@/domain/constantes";
import { obtenerSql } from "@/infrastructure/db/conexion";
import {
  clientesPorNivel,
  topClientesPorPuntos,
  totalesGenerales,
  ultimaSincronizacionExitosa,
} from "@/infrastructure/db/repositorios/consultasPanel";
import { listaDeCumpleanos } from "../fidelizacion/consultasValidacion";

const NIVELES = ["Bronce", "Plata", "Oro"];

export async function obtenerResumen() {
  const sql = obtenerSql();
  const [totales, porNivel, top, sincronizacion, cumpleanos] = await Promise.all([
    totalesGenerales(sql),
    clientesPorNivel(sql),
    topClientesPorPuntos(sql, 10),
    ultimaSincronizacionExitosa(sql),
    listaDeCumpleanos(),
  ]);

  return {
    fechaCorte: FECHA_CORTE,
    totales,
    cumpleanosProximos: cumpleanos.length,
    niveles: NIVELES.map((nivel) => ({ nivel, total: porNivel.find((fila) => fila.nivel === nivel)?.total ?? 0 })),
    top,
    ultimaSincronizacion: sincronizacion,
  };
}

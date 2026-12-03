import {
  DIAS_VENTANA_GASTO,
  FECHA_CORTE,
  UMBRAL_ORO_CENTAVOS,
  UMBRAL_PLATA_CENTAVOS,
  type Nivel,
} from "./constantes";
import { sumarDias } from "./fechas";
import { fechaDelPago, montoMxnCentavos } from "./pagos";
import type { PagoDominio } from "./tipos";

// Ventana de 12 meses: fecha mayor a corte - 365 días y hasta el corte inclusive.
export function gasto12mCentavos(pagos: PagoDominio[]): number {
  const inicioExclusivo = sumarDias(FECHA_CORTE, -DIAS_VENTANA_GASTO);
  return pagos
    .filter((pago) => pago.estado === "succeeded")
    .filter((pago) => {
      const fecha = fechaDelPago(pago);
      return fecha > inicioExclusivo && fecha <= FECHA_CORTE;
    })
    .reduce((total, pago) => total + montoMxnCentavos(pago), 0);
}

export function nivelPorGasto(gastoCentavos: number): Nivel {
  if (gastoCentavos > UMBRAL_ORO_CENTAVOS) return "Oro";
  if (gastoCentavos >= UMBRAL_PLATA_CENTAVOS) return "Plata";
  return "Bronce";
}

export function faltanteParaSiguienteNivel(gastoCentavos: number): { siguiente: Nivel; faltanteCentavos: number } | null {
  const nivel = nivelPorGasto(gastoCentavos);
  if (nivel === "Oro") return null;
  if (nivel === "Plata") return { siguiente: "Oro", faltanteCentavos: UMBRAL_ORO_CENTAVOS + 1 - gastoCentavos };
  return { siguiente: "Plata", faltanteCentavos: UMBRAL_PLATA_CENTAVOS - gastoCentavos };
}

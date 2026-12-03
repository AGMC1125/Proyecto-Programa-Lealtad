import { TIPOS_CAMBIO_A_MXN } from "./constantes";

export function monedaSoportada(moneda: string): boolean {
  return moneda in TIPOS_CAMBIO_A_MXN;
}

// Aritmética en centavos enteros para evitar errores de coma flotante.
export function convertirAMxnCentavos(monto: number, moneda: string): number | null {
  const tipoCambio = TIPOS_CAMBIO_A_MXN[moneda];
  if (tipoCambio === undefined) return null;
  const montoCentavos = Math.round(monto * 100);
  const tipoCambioCentavos = Math.round(tipoCambio * 100);
  return Math.round((montoCentavos * tipoCambioCentavos) / 100);
}

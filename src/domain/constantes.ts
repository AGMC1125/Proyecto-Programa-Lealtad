export const FECHA_CORTE = "2026-04-30";
export const OFFSET_MEXICO_HORAS = -6;

export const TIPOS_CAMBIO_A_MXN: Record<string, number> = {
  USD: 18.5,
  EUR: 20,
  GBP: 23.5,
  CAD: 13.5,
  AUD: 12,
};

export const MXN_POR_PUNTO = 10;
export const PUNTOS_BONO_PEDIDO = 250;
export const DIAS_VENTANA_GASTO = 365;
export const DIAS_MINIMOS_RIESGO = 90;
export const DIAS_VENTANA_CUMPLEANOS = 7;

export const NIVELES = ["Bronce", "Plata", "Oro"] as const;
export type Nivel = (typeof NIVELES)[number];

export const UMBRAL_PLATA_CENTAVOS = 15_000_000;
export const UMBRAL_ORO_CENTAVOS = 40_000_000;

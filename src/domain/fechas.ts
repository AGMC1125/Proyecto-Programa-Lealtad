import { OFFSET_MEXICO_HORAS } from "./constantes";

const MS_POR_DIA = 86_400_000;
const MS_POR_HORA = 3_600_000;

function aMilisegundos(fechaIso: string): number {
  const ms = Date.parse(fechaIso);
  if (Number.isNaN(ms)) throw new Error(`Fecha inválida: ${fechaIso}`);
  return ms;
}

export function fechaLocalMexico(fechaIsoUtc: string): string {
  const ms = aMilisegundos(fechaIsoUtc) + OFFSET_MEXICO_HORAS * MS_POR_HORA;
  return new Date(ms).toISOString().slice(0, 10);
}

export function sumarDias(fecha: string, dias: number): string {
  const ms = aMilisegundos(`${fecha}T00:00:00Z`) + dias * MS_POR_DIA;
  return new Date(ms).toISOString().slice(0, 10);
}

export function diasEntre(desde: string, hasta: string): number {
  const diferencia = aMilisegundos(`${hasta}T00:00:00Z`) - aMilisegundos(`${desde}T00:00:00Z`);
  return Math.round(diferencia / MS_POR_DIA);
}

export function esBisiesto(anio: number): boolean {
  return (anio % 4 === 0 && anio % 100 !== 0) || anio % 400 === 0;
}

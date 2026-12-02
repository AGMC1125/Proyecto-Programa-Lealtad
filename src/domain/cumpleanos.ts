import { DIAS_VENTANA_CUMPLEANOS, FECHA_CORTE } from "./constantes";
import { esBisiesto, sumarDias } from "./fechas";

const FORMATO_FECHA = /^\d{4}-\d{2}-\d{2}/;

// Devuelve la fecha del cumpleaños dentro de la ventana, o null si no cae en ella.
// Quien nació un 29 de febrero celebra el 1 de marzo en los años no bisiestos.
export function fechaCumpleanosEnVentana(dob: string | null): string | null {
  if (!dob || !FORMATO_FECHA.test(dob)) return null;
  const mesDia = dob.slice(5, 10);

  for (let desplazamiento = 0; desplazamiento <= DIAS_VENTANA_CUMPLEANOS; desplazamiento++) {
    const dia = sumarDias(FECHA_CORTE, desplazamiento);
    const celebracion = mesDia === "02-29" && !esBisiesto(Number(dia.slice(0, 4))) ? "03-01" : mesDia;
    if (dia.slice(5) === celebracion) return dia;
  }
  return null;
}

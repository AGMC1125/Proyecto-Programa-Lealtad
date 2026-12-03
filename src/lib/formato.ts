const ZONA = "America/Mexico_City";

export const formatoNumero = (valor: number) => new Intl.NumberFormat("es-MX").format(valor);

export const formatoMxn = (valor: number) =>
  new Intl.NumberFormat("es-MX", { style: "currency", currency: "MXN" }).format(valor);

export const formatoFechaHora = (fecha: Date) =>
  new Intl.DateTimeFormat("es-MX", { dateStyle: "medium", timeStyle: "short", timeZone: ZONA }).format(fecha);

// Recibe "YYYY-MM-DD" y lo muestra sin que la zona horaria lo mueva de día.
export const formatoFecha = (fechaIso: string) =>
  new Intl.DateTimeFormat("es-MX", { dateStyle: "long", timeZone: "UTC" }).format(new Date(`${fechaIso}T00:00:00Z`));

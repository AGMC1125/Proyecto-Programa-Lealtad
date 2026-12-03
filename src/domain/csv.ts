// Una celda que empieza con estos caracteres sería interpretada como fórmula al abrir el archivo en Excel.
const INICIOS_DE_FORMULA = /^[=+\-@\t\r]/;

function celda(valor: string | number): string {
  const texto = String(valor);
  const seguro = INICIOS_DE_FORMULA.test(texto) && typeof valor === "string" ? `'${texto}` : texto;
  return /[",\n\r]/.test(seguro) ? `"${seguro.replace(/"/g, '""')}"` : seguro;
}

// El BOM inicial hace que Excel reconozca los acentos (UTF-8).
export function aCsv(encabezados: string[], filas: (string | number)[][]): string {
  const lineas = [encabezados, ...filas].map((fila) => fila.map(celda).join(","));
  return `﻿${lineas.join("\r\n")}\r\n`;
}

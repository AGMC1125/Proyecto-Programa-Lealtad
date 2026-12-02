export function aEntero(valor: unknown): number | null {
  const numero = typeof valor === "string" && valor.trim() !== "" ? Number(valor) : valor;
  return typeof numero === "number" && Number.isInteger(numero) ? numero : null;
}

export function aNumero(valor: unknown): number | null {
  const numero = typeof valor === "string" && valor.trim() !== "" ? Number(valor) : valor;
  return typeof numero === "number" && Number.isFinite(numero) ? numero : null;
}

export function aTexto(valor: unknown): string | null {
  return typeof valor === "string" && valor.trim() !== "" ? valor.trim() : null;
}

export function aFechaIso(valor: unknown): string | null {
  const texto = aTexto(valor);
  return texto !== null && !Number.isNaN(Date.parse(texto)) ? texto : null;
}

const LARGO_MINIMO = 10;

// Reglas para la contraseña definitiva del cliente; la temporal nunca sirve como definitiva.
export function motivoPasswordInvalida(nueva: string, actual: string): string | null {
  if (nueva.length < LARGO_MINIMO) return `La contraseña debe tener al menos ${LARGO_MINIMO} caracteres`;
  if (!/[A-Za-z]/.test(nueva) || !/\d/.test(nueva)) return "La contraseña debe incluir letras y números";
  if (nueva === actual) return "La nueva contraseña debe ser distinta de la actual";
  return null;
}

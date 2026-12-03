// Texto para quien intenta entrar mientras su cuenta está bloqueada por intentos fallidos.
export function mensajeDeBloqueo(hasta: Date, ahora: Date = new Date()): string {
  const segundos = Math.max(1, Math.ceil((hasta.getTime() - ahora.getTime()) / 1000));
  const unidad = segundos === 1 ? "segundo" : "segundos";
  return `Se superó el límite de intentos fallidos y la cuenta quedó bloqueada por seguridad. Intenta de nuevo en ${segundos} ${unidad}.`;
}

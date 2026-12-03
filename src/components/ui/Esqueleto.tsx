// Bloque que brilla mientras llegan los datos; el tamaño lo define quien lo usa.
export function Esqueleto({ className = "" }: { className?: string }) {
  return <div className={`esqueleto ${className}`} aria-hidden />;
}

import { Esqueleto } from "./Esqueleto";
import { Tarjeta } from "./Tarjeta";

// Forma aproximada de una vista del sistema (título, métricas y tabla), atenuada hasta que lleguen los datos reales.
export function EsqueletoVista() {
  return (
    <div role="status" aria-busy="true" className="opacity-80">
      <span className="sr-only">Cargando contenido</span>
      <div className="mb-6 space-y-2.5">
        <Esqueleto className="h-7 w-48" />
        <Esqueleto className="h-4 w-72 max-w-full" />
      </div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[0, 1, 2, 3].map((i) => (
          <Tarjeta key={i} className="space-y-3 p-5">
            <Esqueleto className="h-4 w-28" />
            <Esqueleto className="h-8 w-24" />
            <Esqueleto className="h-3 w-36" />
          </Tarjeta>
        ))}
      </div>
      <Tarjeta className="mt-6 space-y-4 p-5">
        <Esqueleto className="h-5 w-40" />
        {[0, 1, 2, 3, 4].map((i) => (
          <Esqueleto key={i} className="h-9 w-full" />
        ))}
      </Tarjeta>
    </div>
  );
}

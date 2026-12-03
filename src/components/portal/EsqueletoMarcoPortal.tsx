import { Esqueleto } from "@/components/ui/Esqueleto";
import { EsqueletoVista } from "@/components/ui/EsqueletoVista";

// Marco del portal mientras se comprueba la sesión del cliente.
export function EsqueletoMarcoPortal() {
  return (
    <div className="min-h-screen">
      <header className="border-b border-borde bg-superficie">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-4 px-4 sm:px-6">
          <Esqueleto className="hidden h-8 w-40 md:block" />
          <Esqueleto className="h-9 w-64 max-w-full" />
          <Esqueleto className="size-9 rounded-full" />
        </div>
      </header>
      <main className="mx-auto max-w-5xl px-4 py-6 sm:px-6 sm:py-8">
        <EsqueletoVista />
      </main>
    </div>
  );
}

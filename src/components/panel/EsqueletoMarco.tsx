import { Esqueleto } from "@/components/ui/Esqueleto";
import { EsqueletoVista } from "@/components/ui/EsqueletoVista";

// Marco del panel mientras se comprueba la sesión: barra lateral, encabezado y la vista en esqueleto.
export function EsqueletoMarco() {
  return (
    <div className="min-h-screen lg:grid lg:grid-cols-[16rem_1fr]">
      <aside className="hidden border-r border-borde bg-superficie p-3 lg:block">
        <Esqueleto className="mx-2 mb-6 mt-3 h-8 w-40" />
        {[0, 1, 2, 3, 4, 5, 6].map((i) => (
          <Esqueleto key={i} className="mb-2 h-10 w-full" />
        ))}
      </aside>
      <div>
        <header className="flex h-16 items-center justify-between border-b border-borde bg-superficie px-4 sm:px-8">
          <Esqueleto className="h-8 w-36 lg:hidden" />
          <Esqueleto className="ml-auto size-9 rounded-full" />
        </header>
        <main className="px-4 py-6 sm:px-8 sm:py-8">
          <EsqueletoVista />
        </main>
      </div>
    </div>
  );
}

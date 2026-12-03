import { Search } from "lucide-react";
import { Boton } from "@/components/ui/Boton";

// Formulario GET sin JavaScript: la búsqueda queda en la URL y se puede compartir o recargar.
export function BuscadorClientes({ valor }: { valor: string }) {
  return (
    <form action="/clientes" className="flex gap-2 border-b border-borde p-4">
      <div className="relative flex-1">
        <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-texto-suave" aria-hidden />
        <input
          name="q"
          defaultValue={valor}
          placeholder="Buscar por nombre, correo o número de cliente"
          aria-label="Buscar cliente"
          className="h-10 w-full rounded-lg border border-borde bg-superficie pl-9 pr-3 text-sm placeholder:text-texto-suave/60 focus:border-marca-500 focus:outline-none focus:ring-2 focus:ring-marca-200"
        />
      </div>
      <Boton type="submit">Buscar</Boton>
    </form>
  );
}

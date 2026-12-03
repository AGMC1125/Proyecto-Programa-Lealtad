import type { LucideIcon } from "lucide-react";

export function EstadoVacio({ icono: Icono, titulo, descripcion }: { icono: LucideIcon; titulo: string; descripcion?: string }) {
  return (
    <div className="flex flex-col items-center px-6 py-14 text-center">
      <span className="flex size-12 items-center justify-center rounded-2xl bg-marca-50 text-marca-600">
        <Icono className="size-6" aria-hidden />
      </span>
      <h3 className="mt-4 text-sm font-semibold text-texto">{titulo}</h3>
      {descripcion && <p className="mt-1 max-w-sm text-sm text-texto-suave">{descripcion}</p>}
    </div>
  );
}

import type { LucideIcon } from "lucide-react";
import { Tarjeta } from "./Tarjeta";

export function Metrica({ titulo, valor, detalle, icono: Icono }: { titulo: string; valor: string; detalle?: string; icono: LucideIcon }) {
  return (
    <Tarjeta className="p-5">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-texto-suave">{titulo}</p>
        <span className="flex size-9 items-center justify-center rounded-xl bg-marca-50 text-marca-600">
          <Icono className="size-5" aria-hidden />
        </span>
      </div>
      <p className="mt-3 text-3xl font-semibold tracking-tight text-texto">{valor}</p>
      {detalle && <p className="mt-1 text-xs text-texto-suave">{detalle}</p>}
    </Tarjeta>
  );
}

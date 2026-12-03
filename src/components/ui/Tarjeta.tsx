import type { HTMLAttributes, ReactNode } from "react";

export function Tarjeta({ className = "", ...resto }: HTMLAttributes<HTMLDivElement>) {
  return <div className={`rounded-2xl border border-borde bg-superficie shadow-tarjeta ${className}`} {...resto} />;
}

export function EncabezadoTarjeta({ titulo, descripcion, accion }: { titulo: string; descripcion?: string; accion?: ReactNode }) {
  return (
    <div className="flex items-start justify-between gap-4 border-b border-borde px-5 py-4">
      <div>
        <h2 className="text-sm font-semibold text-texto">{titulo}</h2>
        {descripcion && <p className="mt-0.5 text-xs text-texto-suave">{descripcion}</p>}
      </div>
      {accion}
    </div>
  );
}

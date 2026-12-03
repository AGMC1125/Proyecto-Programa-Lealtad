import { ChevronDown } from "lucide-react";
import { Insignia } from "@/components/ui/Insignia";
import { Tarjeta } from "@/components/ui/Tarjeta";
import { FormularioRol, type RolEditable } from "./FormularioRol";

export function TarjetaRol({ rol }: { rol: RolEditable }) {
  return (
    <Tarjeta>
      <details className="group">
        <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-5 py-4">
          <span className="flex flex-wrap items-center gap-2">
            <span className="font-semibold text-texto">{rol.nombre}</span>
            {rol.es_sistema && <Insignia tono="marca">Rol inicial</Insignia>}
            <span className="text-xs text-texto-suave">
              {rol.usuarios} {rol.usuarios === 1 ? "usuario" : "usuarios"} · {rol.permisos.length} permisos
            </span>
          </span>
          <ChevronDown className="size-4 text-texto-suave transition-transform group-open:rotate-180" aria-hidden />
        </summary>
        <div className="border-t border-borde">
          <FormularioRol rol={rol} />
        </div>
      </details>
    </Tarjeta>
  );
}

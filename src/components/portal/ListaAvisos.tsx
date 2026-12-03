import { Bell } from "lucide-react";
import { EstadoVacio } from "@/components/ui/EstadoVacio";
import { Tarjeta } from "@/components/ui/Tarjeta";
import type { FilaNotificacion } from "@/infrastructure/db/repositorios/notificaciones";
import { formatoFechaHora } from "@/lib/formato";

export function ListaAvisos({ avisos }: { avisos: FilaNotificacion[] }) {
  if (avisos.length === 0) {
    return (
      <Tarjeta>
        <EstadoVacio icono={Bell} titulo="No tienes avisos" descripcion="Aquí aparecerán tus canjes registrados, entregados o cancelados y los cupones próximos a vencer." />
      </Tarjeta>
    );
  }
  return (
    <ul className="space-y-3">
      {avisos.map((a) => (
        <li key={a.id}>
          <Tarjeta className={`flex items-start gap-3 p-4 ${a.leida ? "" : "border-marca-200 bg-marca-50/40"}`}>
            <span className={`mt-1.5 size-2 shrink-0 rounded-full ${a.leida ? "bg-texto-suave/40" : "bg-marca-600"}`} aria-label={a.leida ? "Leído" : "Sin leer"} />
            <div>
              <p className="text-sm text-texto">{a.mensaje}</p>
              <p className="mt-1 text-xs text-texto-suave">{formatoFechaHora(a.creada_en)}</p>
            </div>
          </Tarjeta>
        </li>
      ))}
    </ul>
  );
}

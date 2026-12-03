import { Award } from "lucide-react";
import { InsigniaNivel } from "@/components/ui/InsigniaNivel";
import { formatoMxn, formatoNumero } from "@/lib/formato";

interface Props {
  nombre: string;
  puntosDisponibles: number;
  puntosGanados: number;
  nivel: string;
  siguienteNivel: { nivel: string; faltanteMxn: number } | null;
}

export function TarjetaPuntos({ nombre, puntosDisponibles, puntosGanados, nivel, siguienteNivel }: Props) {
  return (
    <section className="relative overflow-hidden rounded-2xl bg-marca-900 p-6 text-white shadow-tarjeta sm:p-8">
      <div className="absolute -right-16 -top-16 size-64 rounded-full bg-marca-600/40 blur-3xl" aria-hidden />
      <div className="relative flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-sm text-marca-200">Hola, {nombre}</p>
          <p className="mt-4 text-sm font-medium text-marca-100">Puntos disponibles</p>
          <p className="mt-1 text-5xl font-semibold tracking-tight">{formatoNumero(puntosDisponibles)}</p>
          <p className="mt-2 text-xs text-marca-200">{formatoNumero(puntosGanados)} puntos ganados en total</p>
        </div>
        <div className="flex flex-col items-end gap-2">
          <span className="flex size-11 items-center justify-center rounded-xl bg-white/10">
            <Award className="size-6" aria-hidden />
          </span>
          <InsigniaNivel nivel={nivel} />
        </div>
      </div>
      <p className="relative mt-6 rounded-xl bg-white/10 px-4 py-3 text-sm text-marca-100">
        {siguienteNivel
          ? `Te faltan ${formatoMxn(siguienteNivel.faltanteMxn)} de compras en 12 meses para llegar a ${siguienteNivel.nivel}.`
          : "Estás en el nivel más alto. ¡Gracias por tu lealtad!"}
      </p>
    </section>
  );
}

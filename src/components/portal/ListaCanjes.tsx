import { Ticket } from "lucide-react";
import { EstadoVacio } from "@/components/ui/EstadoVacio";
import { Insignia } from "@/components/ui/Insignia";
import { Tarjeta } from "@/components/ui/Tarjeta";
import { formatoFechaHora, formatoNumero } from "@/lib/formato";
import { BotonCancelarCanje } from "./BotonCancelarCanje";

type Tono = "neutro" | "marca" | "exito" | "aviso" | "peligro";

const ESTADOS_CANJE: Record<string, { texto: string; tono: Tono }> = {
  pendiente: { texto: "Pendiente", tono: "aviso" },
  entregado: { texto: "Entregado", tono: "exito" },
  cancelado: { texto: "Cancelado", tono: "neutro" },
};

const ESTADOS_CUPON: Record<string, { texto: string; tono: Tono }> = {
  vigente: { texto: "Vigente", tono: "exito" },
  usado: { texto: "Usado", tono: "neutro" },
  vencido: { texto: "Vencido", tono: "peligro" },
  cancelado: { texto: "Cancelado", tono: "neutro" },
};

export interface CanjeVista {
  id: number;
  recompensa: string;
  puntos: number;
  estado: string;
  creado_en: Date;
  cupon_codigo: string | null;
  cupon_estado: string | null;
  cupon_vence_en: Date | null;
}

// Solo se puede cancelar mientras esté pendiente y, si tiene cupón, mientras siga vigente.
const sePuedeCancelar = (c: CanjeVista) => c.estado === "pendiente" && (c.cupon_estado === null || c.cupon_estado === "vigente");

export function ListaCanjes({ canjes }: { canjes: CanjeVista[] }) {
  if (canjes.length === 0) {
    return (
      <Tarjeta>
        <EstadoVacio icono={Ticket} titulo="Aún no has canjeado recompensas" descripcion="Cuando canjees una, la verás aquí con su estado y, si es un descuento, su cupón." />
      </Tarjeta>
    );
  }
  return (
    <ul className="space-y-3">
      {canjes.map((c) => (
        <li key={c.id}>
          <Tarjeta className="flex flex-wrap items-center justify-between gap-4 p-5">
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="font-semibold text-texto">{c.recompensa}</h3>
                <Insignia tono={ESTADOS_CANJE[c.estado]?.tono}>{ESTADOS_CANJE[c.estado]?.texto ?? c.estado}</Insignia>
              </div>
              <p className="text-xs text-texto-suave">
                {formatoFechaHora(c.creado_en)} · {formatoNumero(c.puntos)} puntos
              </p>
              {c.cupon_codigo && c.cupon_estado && c.cupon_vence_en && (
                <p className="flex flex-wrap items-center gap-2 text-sm">
                  Cupón <strong className="font-mono tracking-wide">{c.cupon_codigo}</strong>
                  <Insignia tono={ESTADOS_CUPON[c.cupon_estado]?.tono}>{ESTADOS_CUPON[c.cupon_estado]?.texto}</Insignia>
                  <span className="text-xs text-texto-suave">vence {formatoFechaHora(c.cupon_vence_en)}</span>
                </p>
              )}
            </div>
            {sePuedeCancelar(c) && <BotonCancelarCanje canjeId={c.id} />}
          </Tarjeta>
        </li>
      ))}
    </ul>
  );
}

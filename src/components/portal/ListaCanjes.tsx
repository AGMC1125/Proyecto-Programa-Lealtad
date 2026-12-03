import { Ticket } from "lucide-react";
import { EstadoVacio } from "@/components/ui/EstadoVacio";
import { ESTADOS_CANJE, ESTADOS_CUPON, sePuedeCancelar } from "@/components/ui/estadosCanje";
import { Insignia } from "@/components/ui/Insignia";
import { Tarjeta } from "@/components/ui/Tarjeta";
import { formatoFechaHora, formatoNumero } from "@/lib/formato";
import { BotonCancelarCanje } from "./BotonCancelarCanje";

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

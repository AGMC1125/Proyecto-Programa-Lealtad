import { Gift, Percent } from "lucide-react";
import { Insignia } from "@/components/ui/Insignia";
import { InsigniaNivel } from "@/components/ui/InsigniaNivel";
import { Tarjeta } from "@/components/ui/Tarjeta";
import { formatoMxn, formatoNumero } from "@/lib/formato";
import { BotonCanjear } from "./BotonCanjear";

export interface RecompensaVista {
  id: number;
  tipo: "producto" | "descuento";
  nombre: string;
  descripcion: string | null;
  fotoUrl: string | null;
  puntos: number;
  stock: number | null;
  nivelMinimo: string;
  descuentoTipo: "porcentaje" | "monto_fijo" | null;
  descuentoValor: number | null;
  compraMinima: number | null;
  vigenciaDias: number | null;
  motivoNoDisponible: string | null;
}

function detalleDeDescuento(r: RecompensaVista): string | null {
  if (r.tipo !== "descuento" || r.descuentoValor === null) return null;
  const valor = r.descuentoTipo === "porcentaje" ? `${r.descuentoValor}% de descuento` : `${formatoMxn(r.descuentoValor)} de descuento`;
  const minima = r.compraMinima ? ` en compras desde ${formatoMxn(r.compraMinima)}` : "";
  const vigencia = r.vigenciaDias ? ` · vigencia de ${r.vigenciaDias} días` : "";
  return `${valor}${minima}${vigencia}`;
}

export function TarjetaRecompensa({ recompensa: r }: { recompensa: RecompensaVista }) {
  const Icono = r.tipo === "descuento" ? Percent : Gift;
  const detalle = detalleDeDescuento(r);
  return (
    <Tarjeta className="flex flex-col overflow-hidden">
      <div className="flex h-36 items-center justify-center bg-marca-50 text-marca-600">
        {r.fotoUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={r.fotoUrl} alt={r.nombre} className="size-full object-cover" />
        ) : (
          <Icono className="size-10" aria-hidden />
        )}
      </div>
      <div className="flex flex-1 flex-col gap-3 p-5">
        <div className="flex flex-wrap items-center gap-2">
          <Insignia tono="marca">{r.tipo === "descuento" ? "Cupón" : "Producto"}</Insignia>
          {r.nivelMinimo !== "Bronce" && <InsigniaNivel nivel={r.nivelMinimo} />}
          {r.stock !== null && r.stock <= 5 && r.stock > 0 && <Insignia tono="aviso">Quedan {r.stock}</Insignia>}
        </div>
        <div>
          <h3 className="font-semibold text-texto">{r.nombre}</h3>
          {r.descripcion && <p className="mt-1 text-sm text-texto-suave">{r.descripcion}</p>}
          {detalle && <p className="mt-1 text-sm text-texto-suave">{detalle}</p>}
        </div>
        <p className="mt-auto text-2xl font-semibold tracking-tight text-marca-700">
          {formatoNumero(r.puntos)} <span className="text-sm font-medium text-texto-suave">puntos</span>
        </p>
        <BotonCanjear recompensaId={r.id} puntos={r.puntos} motivoNoDisponible={r.motivoNoDisponible} />
      </div>
    </Tarjeta>
  );
}

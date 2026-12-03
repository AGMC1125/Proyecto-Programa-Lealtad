import Link from "next/link";
import { PackageCheck } from "lucide-react";
import { EstadoVacio } from "@/components/ui/EstadoVacio";
import { ESTADOS_CANJE, ESTADOS_CUPON, sePuedeCancelar } from "@/components/ui/estadosCanje";
import { Insignia } from "@/components/ui/Insignia";
import { Tabla, Td, Th } from "@/components/ui/Tabla";
import type { FilaCanjePanel } from "@/infrastructure/db/repositorios/consultasCanjes";
import { formatoFechaHora, formatoNumero } from "@/lib/formato";
import { AccionesCanje } from "./AccionesCanje";

function accionPrincipal(canje: FilaCanjePanel) {
  if (canje.estado !== "pendiente") return null;
  if (!canje.cupon_codigo) return "entregar";
  return canje.cupon_estado === "vigente" ? "aplicar-cupon" : null;
}

export function TablaCanjes({ canjes }: { canjes: FilaCanjePanel[] }) {
  if (canjes.length === 0) {
    return <EstadoVacio icono={PackageCheck} titulo="Sin canjes" descripcion="Aquí aparecerán los canjes que hagan los clientes desde su portal." />;
  }
  return (
    <Tabla>
      <thead>
        <tr>
          <Th>Canje</Th>
          <Th>Cliente</Th>
          <Th>Recompensa</Th>
          <Th className="text-right">Puntos</Th>
          <Th>Estado</Th>
          <Th className="text-right">Acciones</Th>
        </tr>
      </thead>
      <tbody>
        {canjes.map((c) => (
          <tr key={c.id} className="align-top hover:bg-fondo/60">
            <Td>
              <span className="font-medium">#{c.id}</span>
              <span className="block text-xs text-texto-suave">{formatoFechaHora(c.creado_en)}</span>
            </Td>
            <Td>
              <Link href={`/clientes/${c.cliente_id}`} className="font-medium text-marca-700 hover:underline">
                {c.cliente}
              </Link>
            </Td>
            <Td>
              {c.recompensa}
              <span className="block text-xs text-texto-suave">{c.tipo === "producto" ? "Producto" : "Descuento"}</span>
            </Td>
            <Td className="text-right tabular-nums">{formatoNumero(c.puntos)}</Td>
            <Td>
              <Insignia tono={ESTADOS_CANJE[c.estado]?.tono}>{ESTADOS_CANJE[c.estado]?.texto ?? c.estado}</Insignia>
              {c.cupon_codigo && c.cupon_estado && c.cupon_vence_en && (
                <span className="mt-1 block text-xs">
                  <span className="font-mono tracking-wide">{c.cupon_codigo}</span> ·{" "}
                  <Insignia tono={ESTADOS_CUPON[c.cupon_estado]?.tono}>{ESTADOS_CUPON[c.cupon_estado]?.texto}</Insignia>
                  <span className="block text-texto-suave">vence {formatoFechaHora(c.cupon_vence_en)}</span>
                </span>
              )}
            </Td>
            <Td className="text-right">
              <AccionesCanje canjeId={c.id} principal={accionPrincipal(c)} puedeCancelar={sePuedeCancelar(c)} />
            </Td>
          </tr>
        ))}
      </tbody>
    </Tabla>
  );
}

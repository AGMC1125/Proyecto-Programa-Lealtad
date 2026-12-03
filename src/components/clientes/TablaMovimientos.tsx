import { History } from "lucide-react";
import { EstadoVacio } from "@/components/ui/EstadoVacio";
import { Insignia } from "@/components/ui/Insignia";
import { Tabla, Td, Th } from "@/components/ui/Tabla";
import { EncabezadoTarjeta, Tarjeta } from "@/components/ui/Tarjeta";
import { formatoFecha, formatoNumero } from "@/lib/formato";

const TIPOS: Record<string, string> = {
  pago: "Pago",
  reembolso: "Reembolso",
  bono_orden_entregada: "Bono por pedido entregado",
  canje: "Canje",
  devolucion: "Devolución",
};

interface Movimiento {
  fecha: string;
  tipo: string;
  referencia: string;
  puntos: number;
}

export function TablaMovimientos({ movimientos }: { movimientos: Movimiento[] }) {
  return (
    <Tarjeta className="overflow-hidden">
      <EncabezadoTarjeta titulo="Historial de puntos" descripcion={`${movimientos.length} movimientos`} />
      {movimientos.length === 0 ? (
        <EstadoVacio icono={History} titulo="Sin movimientos" />
      ) : (
        <div className="max-h-96 overflow-y-auto">
          <Tabla>
            <thead>
              <tr>
                <Th>Fecha</Th>
                <Th>Tipo</Th>
                <Th>Referencia</Th>
                <Th className="text-right">Puntos</Th>
              </tr>
            </thead>
            <tbody>
              {movimientos.map((m) => (
                <tr key={`${m.tipo}-${m.referencia}`}>
                  <Td>{formatoFecha(m.fecha)}</Td>
                  <Td>
                    <Insignia>{TIPOS[m.tipo] ?? m.tipo}</Insignia>
                  </Td>
                  <Td className="text-texto-suave">{m.referencia}</Td>
                  <Td className={`text-right font-medium tabular-nums ${m.puntos < 0 ? "text-aviso" : "text-exito"}`}>
                    {m.puntos > 0 ? "+" : ""}
                    {formatoNumero(m.puntos)}
                  </Td>
                </tr>
              ))}
            </tbody>
          </Tabla>
        </div>
      )}
    </Tarjeta>
  );
}

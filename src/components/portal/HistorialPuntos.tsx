import { History } from "lucide-react";
import { EncabezadoTarjeta, Tarjeta } from "@/components/ui/Tarjeta";
import { EstadoVacio } from "@/components/ui/EstadoVacio";
import { Insignia } from "@/components/ui/Insignia";
import { Tabla, Td, Th } from "@/components/ui/Tabla";
import { formatoFecha, formatoNumero } from "@/lib/formato";

const TIPOS: Record<string, string> = {
  pago: "Compra",
  reembolso: "Reembolso",
  bono_orden_entregada: "Bono por pedido entregado",
  canje: "Canje",
  devolucion: "Devolución",
};

interface Movimiento {
  id: number;
  fecha: string;
  tipo: string;
  puntos: number;
}

export function HistorialPuntos({ movimientos }: { movimientos: Movimiento[] }) {
  return (
    <Tarjeta>
      <EncabezadoTarjeta titulo="Historial de puntos" descripcion="Tus movimientos más recientes" />
      {movimientos.length === 0 ? (
        <EstadoVacio icono={History} titulo="Aún no tienes movimientos" descripcion="Tus compras y canjes aparecerán aquí." />
      ) : (
        <Tabla>
          <thead>
            <tr>
              <Th>Fecha</Th>
              <Th>Movimiento</Th>
              <Th className="text-right">Puntos</Th>
            </tr>
          </thead>
          <tbody>
            {movimientos.map((m) => (
              <tr key={m.id}>
                <Td>{formatoFecha(m.fecha)}</Td>
                <Td>
                  <Insignia tono={m.puntos < 0 ? "aviso" : "neutro"}>{TIPOS[m.tipo] ?? m.tipo}</Insignia>
                </Td>
                <Td className={`text-right font-medium tabular-nums ${m.puntos < 0 ? "text-aviso" : "text-exito"}`}>
                  {m.puntos > 0 ? "+" : ""}
                  {formatoNumero(m.puntos)}
                </Td>
              </tr>
            ))}
          </tbody>
        </Tabla>
      )}
    </Tarjeta>
  );
}

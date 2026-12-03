import { Insignia } from "@/components/ui/Insignia";
import { Tabla, Td, Th } from "@/components/ui/Tabla";
import { EncabezadoTarjeta, Tarjeta } from "@/components/ui/Tarjeta";
import { formatoFechaHora } from "@/lib/formato";

interface Pedido {
  id: number;
  estado: string;
  estado_pago: string | null;
  total: string | null;
  creado_en: Date;
}

interface Pago {
  id: number;
  monto: string;
  moneda: string;
  estado: string;
  creado_en: Date;
}

export function TablasMontos({ pedidos, pagos }: { pedidos: Pedido[]; pagos: Pago[] }) {
  return (
    <div className="grid gap-6 xl:grid-cols-2">
      <Tarjeta className="overflow-hidden">
        <EncabezadoTarjeta titulo="Pedidos" descripcion="Los 50 más recientes" />
        <div className="max-h-80 overflow-y-auto">
          <Tabla>
            <thead>
              <tr>
                <Th>Fecha</Th>
                <Th>Estado</Th>
                <Th>Pago</Th>
                <Th className="text-right">Total</Th>
              </tr>
            </thead>
            <tbody>
              {pedidos.map((p) => (
                <tr key={p.id}>
                  <Td>{formatoFechaHora(p.creado_en)}</Td>
                  <Td>
                    <Insignia>{p.estado}</Insignia>
                  </Td>
                  <Td>{p.estado_pago}</Td>
                  <Td className="text-right tabular-nums">{p.total}</Td>
                </tr>
              ))}
            </tbody>
          </Tabla>
        </div>
      </Tarjeta>
      <Tarjeta className="overflow-hidden">
        <EncabezadoTarjeta titulo="Pagos" descripcion="Los 50 más recientes" />
        <div className="max-h-80 overflow-y-auto">
          <Tabla>
            <thead>
              <tr>
                <Th>Fecha</Th>
                <Th>Estado</Th>
                <Th className="text-right">Monto</Th>
              </tr>
            </thead>
            <tbody>
              {pagos.map((p) => (
                <tr key={p.id}>
                  <Td>{formatoFechaHora(p.creado_en)}</Td>
                  <Td>
                    <Insignia tono={p.estado === "succeeded" ? "exito" : "neutro"}>{p.estado}</Insignia>
                  </Td>
                  <Td className="text-right tabular-nums">
                    {p.monto} {p.moneda}
                  </Td>
                </tr>
              ))}
            </tbody>
          </Tabla>
        </div>
      </Tarjeta>
    </div>
  );
}

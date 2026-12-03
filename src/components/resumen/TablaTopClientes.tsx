import { InsigniaNivel } from "@/components/ui/InsigniaNivel";
import { Tabla, Td, Th } from "@/components/ui/Tabla";
import { EncabezadoTarjeta, Tarjeta } from "@/components/ui/Tarjeta";
import type { FilaTopCliente } from "@/infrastructure/db/repositorios/consultasPanel";
import { formatoNumero } from "@/lib/formato";

export function TablaTopClientes({ clientes }: { clientes: FilaTopCliente[] }) {
  return (
    <Tarjeta className="overflow-hidden">
      <EncabezadoTarjeta titulo="Top 10 por puntos" descripcion="Clientes con más puntos ganados" />
      <Tabla>
        <thead>
          <tr>
            <Th>#</Th>
            <Th>Cliente</Th>
            <Th>Nivel</Th>
            <Th className="text-right">Puntos</Th>
          </tr>
        </thead>
        <tbody>
          {clientes.map((cliente, indice) => (
            <tr key={cliente.id} className="hover:bg-fondo/60">
              <Td className="w-12 text-texto-suave">{indice + 1}</Td>
              <Td className="font-medium">{cliente.nombre}</Td>
              <Td>
                <InsigniaNivel nivel={cliente.nivel} />
              </Td>
              <Td className="text-right font-semibold tabular-nums">{formatoNumero(cliente.puntos_ganados)}</Td>
            </tr>
          ))}
        </tbody>
      </Tabla>
    </Tarjeta>
  );
}

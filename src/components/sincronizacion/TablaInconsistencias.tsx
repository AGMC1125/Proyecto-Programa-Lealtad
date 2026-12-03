import { CircleCheck } from "lucide-react";
import { EstadoVacio } from "@/components/ui/EstadoVacio";
import { Tabla, Td, Th } from "@/components/ui/Tabla";
import type { FilaInconsistencia, FilaResumenInconsistencia } from "@/infrastructure/db/repositorios/consultasSincronizacion";
import { formatoNumero } from "@/lib/formato";

interface Props {
  resumen: FilaResumenInconsistencia[];
  detalle: FilaInconsistencia[];
}

export function TablaInconsistencias({ resumen, detalle }: Props) {
  if (resumen.length === 0) {
    return <EstadoVacio icono={CircleCheck} titulo="Sin inconsistencias" descripcion="Los datos de la fuente no tuvieron problemas en la última sincronización." />;
  }
  return (
    <>
      <Tabla>
        <thead>
          <tr>
            <Th>Fuente</Th>
            <Th>Motivo</Th>
            <Th className="text-right">Casos</Th>
          </tr>
        </thead>
        <tbody>
          {resumen.map((fila) => (
            <tr key={`${fila.fuente}-${fila.motivo}`} className="hover:bg-fondo/60">
              <Td>{fila.fuente}</Td>
              <Td>{fila.motivo}</Td>
              <Td className="text-right tabular-nums">{formatoNumero(fila.total)}</Td>
            </tr>
          ))}
        </tbody>
      </Tabla>
      <details className="border-t border-borde">
        <summary className="cursor-pointer px-5 py-3 text-sm font-medium text-marca-700">Ver los primeros {detalle.length} casos</summary>
        <Tabla>
          <thead>
            <tr>
              <Th>Fuente</Th>
              <Th>Referencia</Th>
              <Th>Motivo</Th>
            </tr>
          </thead>
          <tbody>
            {detalle.map((fila) => (
              <tr key={fila.id}>
                <Td>{fila.fuente}</Td>
                <Td className="font-mono text-xs">{fila.referencia}</Td>
                <Td>{fila.motivo}</Td>
              </tr>
            ))}
          </tbody>
        </Tabla>
      </details>
    </>
  );
}

import { Insignia } from "@/components/ui/Insignia";
import { Tabla, Td, Th } from "@/components/ui/Tabla";
import type { FilaCorrida } from "@/infrastructure/db/repositorios/consultasSincronizacion";
import { formatoFechaHora, formatoNumero } from "@/lib/formato";

const ESTADOS = {
  exitosa: { texto: "Exitosa", tono: "exito" },
  fallida: { texto: "Fallida", tono: "peligro" },
  en_curso: { texto: "En curso", tono: "aviso" },
} as const;

const segundos = (c: FilaCorrida) => (c.fin ? `${Math.round((c.fin.getTime() - c.inicio.getTime()) / 1000)} s` : "—");

// En una corrida exitosa el detalle es un resumen en JSON; en una fallida, el mensaje del error.
function describir(detalle: string | null): string {
  if (!detalle) return "—";
  try {
    const d = JSON.parse(detalle);
    return `${formatoNumero(d.clientes)} clientes · ${formatoNumero(d.pedidos)} pedidos · ${formatoNumero(d.pagos)} pagos · ${formatoNumero(d.inconsistencias)} inconsistencias`;
  } catch {
    return detalle;
  }
}

export function TablaCorridas({ corridas }: { corridas: FilaCorrida[] }) {
  return (
    <Tabla>
      <thead>
        <tr>
          <Th>Inicio</Th>
          <Th>Duración</Th>
          <Th className="text-right">Peticiones</Th>
          <Th>Resultado</Th>
          <Th>Detalle</Th>
        </tr>
      </thead>
      <tbody>
        {corridas.map((c) => (
          <tr key={c.id} className="hover:bg-fondo/60">
            <Td>{formatoFechaHora(c.inicio)}</Td>
            <Td>{segundos(c)}</Td>
            <Td className="text-right tabular-nums">{formatoNumero(c.requests)}</Td>
            <Td>
              <Insignia tono={ESTADOS[c.estado].tono}>{ESTADOS[c.estado].texto}</Insignia>
            </Td>
            <Td className="text-texto-suave">{describir(c.detalle)}</Td>
          </tr>
        ))}
      </tbody>
    </Tabla>
  );
}

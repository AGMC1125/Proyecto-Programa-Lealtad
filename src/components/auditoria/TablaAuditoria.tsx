import { ScrollText } from "lucide-react";
import { EstadoVacio } from "@/components/ui/EstadoVacio";
import { Insignia } from "@/components/ui/Insignia";
import { Tabla, Td, Th } from "@/components/ui/Tabla";
import type { FilaAuditoria } from "@/infrastructure/db/repositorios/auditoria";
import { formatoFechaHora } from "@/lib/formato";
import { ACCIONES, nombreDeActor } from "./accionesAuditoria";

export function TablaAuditoria({ eventos }: { eventos: FilaAuditoria[] }) {
  if (eventos.length === 0) return <EstadoVacio icono={ScrollText} titulo="Aún no hay eventos registrados" />;
  return (
    <Tabla>
      <thead>
        <tr>
          <Th>Fecha</Th>
          <Th>Quién</Th>
          <Th>Acción</Th>
          <Th>Detalle</Th>
        </tr>
      </thead>
      <tbody>
        {eventos.map((e) => (
          <tr key={e.id} className="hover:bg-fondo/60">
            <Td>{formatoFechaHora(e.creado_en)}</Td>
            <Td>{nombreDeActor(e.actor)}</Td>
            <Td>
              <Insignia tono={ACCIONES[e.accion]?.tono}>{ACCIONES[e.accion]?.texto ?? e.accion}</Insignia>
            </Td>
            <Td className="text-texto-suave">{e.detalle ?? "—"}</Td>
          </tr>
        ))}
      </tbody>
    </Tabla>
  );
}

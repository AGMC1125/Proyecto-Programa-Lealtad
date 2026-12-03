import { resumenDelCliente } from "@/application/portal/datosPortal";
import { HistorialPuntos } from "@/components/portal/HistorialPuntos";
import { TarjetaPuntos } from "@/components/portal/TarjetaPuntos";
import { requerirCliente } from "@/lib/paginasCliente";

export default async function PaginaInicioPortal() {
  const cliente = await requerirCliente();
  const resumen = await resumenDelCliente(cliente.clienteId);

  return (
    <div className="space-y-6">
      <TarjetaPuntos
        nombre={cliente.nombre}
        puntosDisponibles={resumen.puntosDisponibles}
        puntosGanados={resumen.puntosGanados}
        nivel={resumen.nivel}
        siguienteNivel={resumen.siguienteNivel}
      />
      <HistorialPuntos movimientos={resumen.historial} />
    </div>
  );
}

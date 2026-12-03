import Link from "next/link";
import { TriangleAlert } from "lucide-react";
import { listaDeClientesEnRiesgo } from "@/application/clientes/consultasClientes";
import { ofertaSugerida } from "@/application/clientes/mensajesSugeridos";
import { BotonCopiarMensaje } from "@/components/clientes/BotonCopiarMensaje";
import { BotonExportarCsv } from "@/components/panel/BotonExportarCsv";
import { EncabezadoPagina } from "@/components/panel/EncabezadoPagina";
import { SinPermiso } from "@/components/panel/SinPermiso";
import { EstadoVacio } from "@/components/ui/EstadoVacio";
import { Insignia } from "@/components/ui/Insignia";
import { InsigniaNivel } from "@/components/ui/InsigniaNivel";
import { Tabla, Td, Th } from "@/components/ui/Tabla";
import { Tarjeta } from "@/components/ui/Tarjeta";
import { mensajeParaClienteEnRiesgo } from "@/domain/mensajes";
import { formatoNumero } from "@/lib/formato";
import { requerirUsuario, tienePermiso } from "@/lib/paginas";

export default async function PaginaRiesgo() {
  const usuario = await requerirUsuario();
  if (!tienePermiso(usuario, "ver_riesgo_cumpleanos")) return <SinPermiso />;
  const [clientes, oferta] = await Promise.all([listaDeClientesEnRiesgo(), ofertaSugerida()]);

  return (
    <>
      <EncabezadoPagina titulo="Clientes en riesgo" descripcion={`${formatoNumero(clientes.length)} clientes con pagos exitosos y 90 días o más sin actividad.`} accion={tienePermiso(usuario, "exportar_reportes") && <BotonExportarCsv reporte="riesgo" />} />
      <Tarjeta className="overflow-hidden">
        {clientes.length === 0 ? (
          <EstadoVacio icono={TriangleAlert} titulo="No hay clientes en riesgo" />
        ) : (
          <Tabla>
            <thead>
              <tr>
                <Th>Cliente</Th>
                <Th>Nivel</Th>
                <Th className="text-right">Puntos ganados</Th>
                <Th className="text-right">Días sin actividad</Th>
                <Th>
                  <span className="sr-only">Mensaje sugerido</span>
                </Th>
              </tr>
            </thead>
            <tbody>
              {clientes.map((c) => (
                <tr key={c.id} className="hover:bg-fondo/60">
                  <Td>
                    <Link href={`/clientes/${c.id}`} className="font-medium text-marca-700 hover:underline">
                      {c.nombre}
                    </Link>
                  </Td>
                  <Td>
                    <InsigniaNivel nivel={c.nivel} />
                  </Td>
                  <Td className="text-right tabular-nums">{formatoNumero(c.puntos_ganados)}</Td>
                  <Td className="text-right">
                    <Insignia tono="peligro">{c.dias_sin_actividad} días</Insignia>
                  </Td>
                  <Td className="text-right">
                    <BotonCopiarMensaje mensaje={mensajeParaClienteEnRiesgo(c.nombre, c.dias_sin_actividad, oferta)} />
                  </Td>
                </tr>
              ))}
            </tbody>
          </Tabla>
        )}
      </Tarjeta>
    </>
  );
}

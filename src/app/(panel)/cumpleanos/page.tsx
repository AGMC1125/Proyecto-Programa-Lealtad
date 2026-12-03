import Link from "next/link";
import { Cake } from "lucide-react";
import { cumpleanosConNombre } from "@/application/clientes/consultasClientes";
import { ofertaSugerida } from "@/application/clientes/mensajesSugeridos";
import { BotonCopiarMensaje } from "@/components/clientes/BotonCopiarMensaje";
import { BotonExportarCsv } from "@/components/panel/BotonExportarCsv";
import { EncabezadoPagina } from "@/components/panel/EncabezadoPagina";
import { SinPermiso } from "@/components/panel/SinPermiso";
import { EstadoVacio } from "@/components/ui/EstadoVacio";
import { InsigniaNivel } from "@/components/ui/InsigniaNivel";
import { Tabla, Td, Th } from "@/components/ui/Tabla";
import { Tarjeta } from "@/components/ui/Tarjeta";
import { mensajeDeCumpleanos } from "@/domain/mensajes";
import { formatoFecha } from "@/lib/formato";
import { requerirUsuario, tienePermiso } from "@/lib/paginas";

export default async function PaginaCumpleanos() {
  const usuario = await requerirUsuario();
  if (!tienePermiso(usuario, "ver_riesgo_cumpleanos")) return <SinPermiso />;
  const [clientes, oferta] = await Promise.all([cumpleanosConNombre(), ofertaSugerida()]);

  return (
    <>
      <EncabezadoPagina titulo="Cumpleaños próximos" descripcion="Clientes que cumplen años desde la fecha de corte y durante los siguientes 7 días." accion={tienePermiso(usuario, "exportar_reportes") && <BotonExportarCsv reporte="cumpleanos" />} />
      <Tarjeta className="overflow-hidden">
        {clientes.length === 0 ? (
          <EstadoVacio icono={Cake} titulo="No hay cumpleaños en este periodo" />
        ) : (
          <Tabla>
            <thead>
              <tr>
                <Th>Cliente</Th>
                <Th>Nivel</Th>
                <Th>Fecha de cumpleaños</Th>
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
                  <Td>{formatoFecha(c.fecha)}</Td>
                  <Td className="text-right">
                    <BotonCopiarMensaje mensaje={mensajeDeCumpleanos(c.nombre, oferta)} />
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

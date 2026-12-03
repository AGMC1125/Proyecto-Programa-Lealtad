import Link from "next/link";
import { TriangleAlert } from "lucide-react";
import { listaDeClientesEnRiesgo } from "@/application/clientes/consultasClientes";
import { EncabezadoPagina } from "@/components/panel/EncabezadoPagina";
import { SinPermiso } from "@/components/panel/SinPermiso";
import { EstadoVacio } from "@/components/ui/EstadoVacio";
import { Insignia } from "@/components/ui/Insignia";
import { InsigniaNivel } from "@/components/ui/InsigniaNivel";
import { Tabla, Td, Th } from "@/components/ui/Tabla";
import { Tarjeta } from "@/components/ui/Tarjeta";
import { formatoNumero } from "@/lib/formato";
import { requerirUsuario, tienePermiso } from "@/lib/paginas";

export default async function PaginaRiesgo() {
  const usuario = await requerirUsuario();
  if (!tienePermiso(usuario, "ver_riesgo_cumpleanos")) return <SinPermiso />;
  const clientes = await listaDeClientesEnRiesgo();

  return (
    <>
      <EncabezadoPagina titulo="Clientes en riesgo" descripcion={`${formatoNumero(clientes.length)} clientes con pagos exitosos y 90 días o más sin actividad.`} />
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
                </tr>
              ))}
            </tbody>
          </Tabla>
        )}
      </Tarjeta>
    </>
  );
}

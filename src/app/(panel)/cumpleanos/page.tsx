import Link from "next/link";
import { Cake } from "lucide-react";
import { cumpleanosConNombre } from "@/application/clientes/consultasClientes";
import { EncabezadoPagina } from "@/components/panel/EncabezadoPagina";
import { SinPermiso } from "@/components/panel/SinPermiso";
import { EstadoVacio } from "@/components/ui/EstadoVacio";
import { InsigniaNivel } from "@/components/ui/InsigniaNivel";
import { Tabla, Td, Th } from "@/components/ui/Tabla";
import { Tarjeta } from "@/components/ui/Tarjeta";
import { formatoFecha } from "@/lib/formato";
import { requerirUsuario, tienePermiso } from "@/lib/paginas";

export default async function PaginaCumpleanos() {
  const usuario = await requerirUsuario();
  if (!tienePermiso(usuario, "ver_riesgo_cumpleanos")) return <SinPermiso />;
  const clientes = await cumpleanosConNombre();

  return (
    <>
      <EncabezadoPagina titulo="Cumpleaños próximos" descripcion="Clientes que cumplen años desde la fecha de corte y durante los siguientes 7 días." />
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
                </tr>
              ))}
            </tbody>
          </Tabla>
        )}
      </Tarjeta>
    </>
  );
}

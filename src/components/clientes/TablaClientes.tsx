import Link from "next/link";
import { Search } from "lucide-react";
import { EstadoVacio } from "@/components/ui/EstadoVacio";
import { InsigniaNivel } from "@/components/ui/InsigniaNivel";
import { Tabla, Td, Th } from "@/components/ui/Tabla";
import type { FilaClienteLista } from "@/infrastructure/db/repositorios/consultasClientes";
import { formatoNumero } from "@/lib/formato";

export function TablaClientes({ clientes }: { clientes: FilaClienteLista[] }) {
  if (clientes.length === 0) {
    return <EstadoVacio icono={Search} titulo="Sin resultados" descripcion="Prueba con otro nombre, correo o número de cliente." />;
  }
  return (
    <Tabla>
      <thead>
        <tr>
          <Th>Cliente</Th>
          <Th>Correo</Th>
          <Th>Nivel</Th>
          <Th className="text-right">Puntos ganados</Th>
        </tr>
      </thead>
      <tbody>
        {clientes.map((c) => (
          <tr key={c.id} className="hover:bg-fondo/60">
            <Td>
              <Link href={`/clientes/${c.id}`} className="font-medium text-marca-700 hover:underline">
                {c.nombre}
              </Link>
              <span className="ml-2 text-xs text-texto-suave">#{c.id}</span>
            </Td>
            <Td className="text-texto-suave">{c.correo}</Td>
            <Td>
              <InsigniaNivel nivel={c.nivel} />
            </Td>
            <Td className="text-right tabular-nums">{formatoNumero(c.puntos_ganados)}</Td>
          </tr>
        ))}
      </tbody>
    </Tabla>
  );
}

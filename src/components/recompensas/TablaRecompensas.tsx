import Link from "next/link";
import { Gift } from "lucide-react";
import { EstadoVacio } from "@/components/ui/EstadoVacio";
import { Insignia } from "@/components/ui/Insignia";
import { InsigniaNivel } from "@/components/ui/InsigniaNivel";
import { Tabla, Td, Th } from "@/components/ui/Tabla";
import type { FilaRecompensa } from "@/infrastructure/db/repositorios/recompensasAdmin";
import { formatoNumero } from "@/lib/formato";

export function TablaRecompensas({ recompensas }: { recompensas: FilaRecompensa[] }) {
  if (recompensas.length === 0) {
    return <EstadoVacio icono={Gift} titulo="Aún no hay recompensas" descripcion="Crea la primera para que los clientes puedan canjear sus puntos." />;
  }
  return (
    <Tabla>
      <thead>
        <tr>
          <Th>Recompensa</Th>
          <Th>Tipo</Th>
          <Th>Nivel</Th>
          <Th className="text-right">Puntos</Th>
          <Th className="text-right">Stock</Th>
          <Th className="text-right">Canjes</Th>
          <Th>Estado</Th>
        </tr>
      </thead>
      <tbody>
        {recompensas.map((r) => (
          <tr key={r.id} className="hover:bg-fondo/60">
            <Td>
              <Link href={`/recompensas/${r.id}`} className="font-medium text-marca-700 hover:underline">
                {r.nombre}
              </Link>
            </Td>
            <Td>{r.tipo === "producto" ? "Producto" : "Descuento"}</Td>
            <Td>
              <InsigniaNivel nivel={r.nivel_minimo} />
            </Td>
            <Td className="text-right tabular-nums">{formatoNumero(r.puntos)}</Td>
            <Td className="text-right tabular-nums">{r.stock === null ? "Ilimitado" : formatoNumero(r.stock)}</Td>
            <Td className="text-right tabular-nums">{formatoNumero(r.canjes)}</Td>
            <Td>
              <Insignia tono={r.activo ? "exito" : "neutro"}>{r.activo ? "Activa" : "Inactiva"}</Insignia>
            </Td>
          </tr>
        ))}
      </tbody>
    </Tabla>
  );
}

import { Insignia } from "@/components/ui/Insignia";
import { Tabla, Td, Th } from "@/components/ui/Tabla";
import { puntosPorPrecio, type ProductoCatalogo } from "@/domain/productoRecompensa";
import { formatoMxn, formatoNumero } from "@/lib/formato";
import { BotonImportar } from "./BotonImportar";

export function TablaProductosFuente({ productos, importados }: { productos: ProductoCatalogo[]; importados: Set<number> }) {
  return (
    <Tabla>
      <thead>
        <tr>
          <Th>Producto</Th>
          <Th>Categoría</Th>
          <Th className="text-right">Precio</Th>
          <Th className="text-right">Puntos</Th>
          <Th className="text-right">Stock</Th>
          <Th>
            <span className="sr-only">Acción</span>
          </Th>
        </tr>
      </thead>
      <tbody>
        {productos.map((p) => (
          <tr key={p.id} className="hover:bg-fondo/60">
            <Td className="font-medium">{p.titulo}</Td>
            <Td className="text-texto-suave">{p.categoria ?? "—"}</Td>
            <Td className="text-right tabular-nums">{formatoMxn(p.precio)}</Td>
            <Td className="text-right tabular-nums">{formatoNumero(puntosPorPrecio(p.precio))}</Td>
            <Td className="text-right tabular-nums">{formatoNumero(p.stock)}</Td>
            <Td className="text-right">{importados.has(p.id) ? <Insignia tono="exito">Importado</Insignia> : <BotonImportar productoId={p.id} nombre={p.titulo} />}</Td>
          </tr>
        ))}
      </tbody>
    </Tabla>
  );
}

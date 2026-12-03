import { KeyRound } from "lucide-react";
import { EstadoVacio } from "@/components/ui/EstadoVacio";
import { Insignia } from "@/components/ui/Insignia";
import { Tabla, Td, Th } from "@/components/ui/Tabla";
import { formatoFechaHora } from "@/lib/formato";
import { BotonRevocar } from "./BotonRevocar";

export interface TokenVista {
  id: number;
  nombre: string;
  creado_en: Date;
  revocado_en: Date | null;
}

export function TablaTokens({ tokens }: { tokens: TokenVista[] }) {
  if (tokens.length === 0) {
    return <EstadoVacio icono={KeyRound} titulo="Aún no hay tokens" descripcion="Genera uno para que otro sistema consulte los endpoints de validación." />;
  }
  return (
    <Tabla>
      <thead>
        <tr>
          <Th>Nombre</Th>
          <Th>Creado</Th>
          <Th>Estado</Th>
          <Th className="text-right">Acciones</Th>
        </tr>
      </thead>
      <tbody>
        {tokens.map((t) => (
          <tr key={t.id} className="align-top hover:bg-fondo/60">
            <Td className="font-medium">{t.nombre}</Td>
            <Td className="text-texto-suave">{formatoFechaHora(t.creado_en)}</Td>
            <Td>
              {t.revocado_en ? <Insignia tono="neutro">Revocado el {formatoFechaHora(t.revocado_en)}</Insignia> : <Insignia tono="exito">Vigente</Insignia>}
            </Td>
            <Td className="text-right">{!t.revocado_en && <BotonRevocar tokenId={t.id} />}</Td>
          </tr>
        ))}
      </tbody>
    </Tabla>
  );
}

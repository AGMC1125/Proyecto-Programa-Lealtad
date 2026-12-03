import { Gift } from "lucide-react";
import { catalogoDelCliente } from "@/application/portal/datosPortal";
import { EncabezadoPagina } from "@/components/panel/EncabezadoPagina";
import { TarjetaRecompensa } from "@/components/portal/TarjetaRecompensa";
import { EstadoVacio } from "@/components/ui/EstadoVacio";
import { Tarjeta } from "@/components/ui/Tarjeta";
import { requerirCliente } from "@/lib/paginasCliente";

export default async function PaginaCatalogo() {
  const cliente = await requerirCliente();
  const recompensas = await catalogoDelCliente(cliente.clienteId);

  return (
    <>
      <EncabezadoPagina titulo="Catálogo de recompensas" descripcion="Canjea tus puntos por productos y cupones de descuento." />
      {recompensas.length === 0 ? (
        <Tarjeta>
          <EstadoVacio icono={Gift} titulo="Pronto habrá recompensas" descripcion="Todavía no hay recompensas disponibles." />
        </Tarjeta>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {recompensas.map((recompensa) => (
            <TarjetaRecompensa key={recompensa.id} recompensa={recompensa} />
          ))}
        </div>
      )}
    </>
  );
}

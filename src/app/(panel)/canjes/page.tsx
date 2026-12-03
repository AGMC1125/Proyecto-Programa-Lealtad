import { listarCanjes } from "@/application/canjes/consultasCanjes";
import { FiltroEstadoCanjes } from "@/components/canjes/FiltroEstadoCanjes";
import { TablaCanjes } from "@/components/canjes/TablaCanjes";
import { EncabezadoPagina } from "@/components/panel/EncabezadoPagina";
import { SinPermiso } from "@/components/panel/SinPermiso";
import { Tarjeta } from "@/components/ui/Tarjeta";
import { requerirUsuario, tienePermiso } from "@/lib/paginas";

export default async function PaginaCanjes({ searchParams }: { searchParams: Promise<{ estado?: string }> }) {
  const usuario = await requerirUsuario();
  if (!tienePermiso(usuario, "gestionar_canjes")) return <SinPermiso />;

  const { estado = "" } = await searchParams;
  const canjes = await listarCanjes(estado);

  return (
    <>
      <EncabezadoPagina titulo="Canjes" descripcion="Entrega productos, aplica cupones o cancela canjes. Se muestran los 100 más recientes." />
      <Tarjeta className="overflow-hidden">
        <FiltroEstadoCanjes actual={estado} />
        <TablaCanjes canjes={canjes} />
      </Tarjeta>
    </>
  );
}

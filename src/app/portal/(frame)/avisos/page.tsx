import { avisosDelCliente } from "@/application/portal/avisosPortal";
import { EncabezadoPagina } from "@/components/panel/EncabezadoPagina";
import { BotonMarcarLeidos } from "@/components/portal/BotonMarcarLeidos";
import { ListaAvisos } from "@/components/portal/ListaAvisos";
import { requerirCliente } from "@/lib/paginasCliente";

export default async function PaginaAvisos() {
  const cliente = await requerirCliente();
  const avisos = await avisosDelCliente(cliente.clienteId);

  return (
    <>
      <EncabezadoPagina
        titulo="Avisos"
        descripcion="Novedades de tus canjes y de tus cupones."
        accion={avisos.some((a) => !a.leida) && <BotonMarcarLeidos />}
      />
      <ListaAvisos avisos={avisos} />
    </>
  );
}

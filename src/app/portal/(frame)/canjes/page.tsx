import { canjesYCuponesDelCliente } from "@/application/portal/datosPortal";
import { EncabezadoPagina } from "@/components/panel/EncabezadoPagina";
import { ListaCanjes } from "@/components/portal/ListaCanjes";
import { requerirCliente } from "@/lib/paginasCliente";

export default async function PaginaMisCanjes() {
  const cliente = await requerirCliente();
  const canjes = await canjesYCuponesDelCliente(cliente.clienteId);

  return (
    <>
      <EncabezadoPagina titulo="Mis canjes" descripcion="Estado de tus canjes y tus cupones de descuento." />
      <ListaCanjes canjes={canjes} />
    </>
  );
}

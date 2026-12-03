import { listarClientes } from "@/application/clientes/consultasClientes";
import { BuscadorClientes } from "@/components/clientes/BuscadorClientes";
import { Paginacion } from "@/components/clientes/Paginacion";
import { TablaClientes } from "@/components/clientes/TablaClientes";
import { EncabezadoPagina } from "@/components/panel/EncabezadoPagina";
import { SinPermiso } from "@/components/panel/SinPermiso";
import { Tarjeta } from "@/components/ui/Tarjeta";
import { requerirUsuario, tienePermiso } from "@/lib/paginas";

export default async function PaginaClientes({ searchParams }: { searchParams: Promise<{ q?: string; pagina?: string }> }) {
  const usuario = await requerirUsuario();
  if (!tienePermiso(usuario, "buscar_cliente")) return <SinPermiso />;

  const { q = "", pagina = "1" } = await searchParams;
  const busqueda = q.trim().slice(0, 80);
  const numeroDePagina = Math.max(1, Math.floor(Number(pagina)) || 1);
  const { clientes, total, paginas } = await listarClientes(busqueda, numeroDePagina);

  return (
    <>
      <EncabezadoPagina titulo="Clientes" descripcion="Busca un cliente para ver sus puntos, nivel e historial." />
      <Tarjeta className="overflow-hidden">
        <BuscadorClientes valor={busqueda} />
        <TablaClientes clientes={clientes} />
        <Paginacion pagina={numeroDePagina} paginas={paginas} total={total} ruta="/clientes" busqueda={busqueda} />
      </Tarjeta>
    </>
  );
}

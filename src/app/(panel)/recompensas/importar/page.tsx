import { CloudOff } from "lucide-react";
import { consultarProductosFuente } from "@/application/recompensas/importarProductos";
import { Paginacion } from "@/components/clientes/Paginacion";
import { EncabezadoPagina } from "@/components/panel/EncabezadoPagina";
import { SinPermiso } from "@/components/panel/SinPermiso";
import { TablaProductosFuente } from "@/components/recompensas/TablaProductosFuente";
import { EstadoVacio } from "@/components/ui/EstadoVacio";
import { Tarjeta } from "@/components/ui/Tarjeta";
import { requerirUsuario, tienePermiso } from "@/lib/paginas";

export default async function PaginaImportarProductos({ searchParams }: { searchParams: Promise<{ pagina?: string }> }) {
  const usuario = await requerirUsuario();
  if (!tienePermiso(usuario, "gestionar_recompensas")) return <SinPermiso />;

  const numeroDePagina = Math.max(1, Math.floor(Number((await searchParams).pagina)) || 1);
  const fuente = await consultarProductosFuente(numeroDePagina).catch(() => null);

  return (
    <>
      <EncabezadoPagina titulo="Importar productos" descripcion="Productos de la tienda como base del catálogo. Se importan inactivos para que revises su nombre y foto antes de publicarlos." />
      <Tarjeta className="overflow-hidden">
        {fuente ? (
          <>
            <TablaProductosFuente productos={fuente.productos} importados={fuente.importados} />
            <Paginacion pagina={numeroDePagina} paginas={fuente.paginas} total={fuente.total} ruta="/recompensas/importar" busqueda="" />
          </>
        ) : (
          <EstadoVacio icono={CloudOff} titulo="No se pudo consultar la fuente de productos" descripcion="Inténtalo de nuevo en unos minutos." />
        )}
      </Tarjeta>
    </>
  );
}

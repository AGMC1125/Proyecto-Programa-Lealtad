import Link from "next/link";
import { PackagePlus, Plus } from "lucide-react";
import { consultarRecompensas } from "@/application/recompensas/gestionRecompensas";
import { EncabezadoPagina } from "@/components/panel/EncabezadoPagina";
import { SinPermiso } from "@/components/panel/SinPermiso";
import { TablaRecompensas } from "@/components/recompensas/TablaRecompensas";
import { Tarjeta } from "@/components/ui/Tarjeta";
import { requerirUsuario, tienePermiso } from "@/lib/paginas";

export default async function PaginaRecompensas() {
  const usuario = await requerirUsuario();
  if (!tienePermiso(usuario, "gestionar_recompensas")) return <SinPermiso />;
  const recompensas = await consultarRecompensas();

  return (
    <>
      <EncabezadoPagina
        titulo="Recompensas"
        descripcion="Catálogo que los clientes ven en su portal."
        accion={
          <div className="flex gap-2">
            <Link href="/recompensas/importar" className="inline-flex h-10 items-center gap-2 rounded-lg border border-borde bg-superficie px-4 text-sm font-medium text-texto hover:bg-fondo">
              <PackagePlus className="size-4" aria-hidden /> Importar productos
            </Link>
            <Link href="/recompensas/nueva" className="inline-flex h-10 items-center gap-2 rounded-lg bg-marca-600 px-4 text-sm font-medium text-white shadow-sm hover:bg-marca-700">
              <Plus className="size-4" aria-hidden /> Nueva recompensa
            </Link>
          </div>
        }
      />
      <Tarjeta className="overflow-hidden">
        <TablaRecompensas recompensas={recompensas} />
      </Tarjeta>
    </>
  );
}

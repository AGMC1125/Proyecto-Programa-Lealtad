import Link from "next/link";
import { Plus } from "lucide-react";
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
          <Link href="/recompensas/nueva" className="inline-flex h-10 items-center gap-2 rounded-lg bg-marca-600 px-4 text-sm font-medium text-white shadow-sm hover:bg-marca-700">
            <Plus className="size-4" aria-hidden /> Nueva recompensa
          </Link>
        }
      />
      <Tarjeta className="overflow-hidden">
        <TablaRecompensas recompensas={recompensas} />
      </Tarjeta>
    </>
  );
}

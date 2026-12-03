import { EncabezadoPagina } from "@/components/panel/EncabezadoPagina";
import { SinPermiso } from "@/components/panel/SinPermiso";
import { FormularioRecompensa, RECOMPENSA_VACIA } from "@/components/recompensas/FormularioRecompensa";
import { Tarjeta } from "@/components/ui/Tarjeta";
import { requerirUsuario, tienePermiso } from "@/lib/paginas";

export default async function PaginaNuevaRecompensa() {
  const usuario = await requerirUsuario();
  if (!tienePermiso(usuario, "gestionar_recompensas")) return <SinPermiso />;

  return (
    <>
      <EncabezadoPagina titulo="Nueva recompensa" />
      <Tarjeta className="max-w-2xl p-6">
        <FormularioRecompensa inicial={RECOMPENSA_VACIA} />
      </Tarjeta>
    </>
  );
}

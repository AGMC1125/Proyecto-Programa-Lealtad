import { aplicarCupon, cancelarCanje, entregarCanje } from "@/application/canjes/gestionCanjes";
import { noEncontrado } from "@/lib/errores";
import { idDeRuta, responder } from "@/lib/http";
import { exigirPermiso } from "@/lib/sesion";

const ACCIONES = new Map<string, (canjeId: number, actor: string) => Promise<void>>([
  ["cancelar", (id, actor) => cancelarCanje(id, actor)],
  ["entregar", entregarCanje],
  ["aplicar-cupon", aplicarCupon],
]);

export async function POST(_request: Request, contexto: { params: Promise<{ id: string; accion: string }> }) {
  return responder(async () => {
    const actor = await exigirPermiso("gestionar_canjes");
    const { id, accion } = await contexto.params;
    const ejecutar = ACCIONES.get(accion);
    if (!ejecutar) throw noEncontrado("Acción no encontrada");
    await ejecutar(idDeRuta(id), actor.correo);
    return { ok: true };
  });
}

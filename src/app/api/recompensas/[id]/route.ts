import { consultarRecompensa, esquemaRecompensa, modificarRecompensa } from "@/application/recompensas/gestionRecompensas";
import { idDeRuta, leerJson, responder } from "@/lib/http";
import { exigirPermiso } from "@/lib/sesion";

type Contexto = { params: Promise<{ id: string }> };

export async function GET(_request: Request, { params }: Contexto) {
  return responder(async () => {
    await exigirPermiso("gestionar_recompensas");
    return consultarRecompensa(idDeRuta((await params).id));
  });
}

export async function PUT(request: Request, { params }: Contexto) {
  return responder(async () => {
    const actor = await exigirPermiso("gestionar_recompensas");
    await modificarRecompensa(idDeRuta((await params).id), await leerJson(request, esquemaRecompensa), actor.correo);
    return { ok: true };
  });
}

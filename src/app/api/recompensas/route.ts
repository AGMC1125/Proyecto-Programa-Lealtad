import { altaDeRecompensa, consultarRecompensas, esquemaRecompensa } from "@/application/recompensas/gestionRecompensas";
import { leerJson, responder } from "@/lib/http";
import { exigirPermiso } from "@/lib/sesion";

export async function GET() {
  return responder(async () => {
    await exigirPermiso("gestionar_recompensas");
    return consultarRecompensas();
  });
}

export async function POST(request: Request) {
  return responder(async () => {
    const actor = await exigirPermiso("gestionar_recompensas");
    return altaDeRecompensa(await leerJson(request, esquemaRecompensa), actor.correo);
  }, 201);
}

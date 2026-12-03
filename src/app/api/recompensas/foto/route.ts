import { subirFotoDeRecompensa } from "@/infrastructure/storage/fotos";
import { solicitudInvalida } from "@/lib/errores";
import { responder } from "@/lib/http";
import { exigirPermiso } from "@/lib/sesion";

export async function POST(request: Request) {
  return responder(async () => {
    await exigirPermiso("gestionar_recompensas");
    const archivo = (await request.formData()).get("foto");
    if (!(archivo instanceof File)) throw solicitudInvalida("Selecciona una foto");
    return { url: await subirFotoDeRecompensa(archivo) };
  }, 201);
}

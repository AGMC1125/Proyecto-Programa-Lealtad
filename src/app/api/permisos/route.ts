import { ETIQUETAS_PERMISOS } from "@/lib/permisos";
import { responder } from "@/lib/http";
import { exigirSesion } from "@/lib/sesion";

export async function GET() {
  return responder(async () => {
    await exigirSesion();
    return Object.entries(ETIQUETAS_PERMISOS).map(([clave, etiqueta]) => ({ clave, etiqueta }));
  });
}

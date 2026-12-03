import { sincronizarManualmente } from "@/application/sincronizacion/gestionSincronizacion";
import { responder } from "@/lib/http";
import { exigirPermiso } from "@/lib/sesion";

// La corrida tarda unos 25 segundos; se deja el mismo margen que el cron de Vercel.
export const maxDuration = 300;

export async function POST() {
  return responder(async () => {
    const actor = await exigirPermiso("ejecutar_sincronizacion");
    return sincronizarManualmente(actor.correo);
  });
}

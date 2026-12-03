import { sincronizarProgramada } from "@/application/sincronizacion/gestionSincronizacion";
import { SincronizacionEnCurso } from "@/application/sincronizar";

export const maxDuration = 300;

// Vercel Cron envía "Authorization: Bearer <CRON_SECRET>"; sin ese secreto la ruta no responde datos.
export async function GET(request: Request) {
  const secreto = process.env.CRON_SECRET;
  if (!secreto || request.headers.get("authorization") !== `Bearer ${secreto}`) {
    return Response.json({ error: "No autorizado" }, { status: 401 });
  }
  try {
    return Response.json(await sincronizarProgramada());
  } catch (error) {
    if (error instanceof SincronizacionEnCurso) return Response.json({ error: error.message }, { status: 409 });
    return Response.json({ error: "La sincronización falló" }, { status: 500 });
  }
}

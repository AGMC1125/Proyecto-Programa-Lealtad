import { cerrarSesion } from "@/application/auth/cerrarSesion";
import { responder } from "@/lib/http";

export async function POST() {
  return responder(async () => {
    await cerrarSesion();
    return { ok: true };
  });
}

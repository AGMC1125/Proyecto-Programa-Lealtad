import { cerrarSesionCliente } from "@/application/portal/sesionPortal";
import { responder } from "@/lib/http";

export async function POST() {
  return responder(async () => {
    await cerrarSesionCliente();
    return { ok: true };
  });
}

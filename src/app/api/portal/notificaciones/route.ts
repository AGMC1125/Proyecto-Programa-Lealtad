import { avisosDelCliente, marcarAvisosComoLeidos } from "@/application/portal/avisosPortal";
import { responder } from "@/lib/http";
import { exigirClienteActivo } from "@/lib/sesionCliente";

export async function GET() {
  return responder(async () => avisosDelCliente((await exigirClienteActivo()).clienteId));
}

// Marca como leídos todos los avisos del cliente de la sesión.
export async function PATCH() {
  return responder(async () => {
    await marcarAvisosComoLeidos((await exigirClienteActivo()).clienteId);
  });
}

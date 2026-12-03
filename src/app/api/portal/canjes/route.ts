import { z } from "zod";
import { canjearRecompensa } from "@/application/canjes/canjear";
import { canjesYCuponesDelCliente } from "@/application/portal/datosPortal";
import { leerJson, responder } from "@/lib/http";
import { exigirClienteActivo } from "@/lib/sesionCliente";

const esquema = z.object({ recompensaId: z.number().int().positive("Elige una recompensa") });

export async function GET() {
  return responder(async () => canjesYCuponesDelCliente((await exigirClienteActivo()).clienteId));
}

export async function POST(request: Request) {
  return responder(async () => {
    const cliente = await exigirClienteActivo();
    const { recompensaId } = await leerJson(request, esquema);
    return canjearRecompensa(cliente.clienteId, recompensaId);
  }, 201);
}

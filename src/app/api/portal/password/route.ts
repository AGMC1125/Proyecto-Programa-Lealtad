import { z } from "zod";
import { cambiarPasswordCliente } from "@/application/portal/sesionPortal";
import { leerJson, responder } from "@/lib/http";
import { exigirCliente, guardarCookieDeCliente } from "@/lib/sesionCliente";

const esquema = z.object({
  actual: z.string().min(1, "Escribe tu contraseña actual"),
  nueva: z.string().min(1, "Escribe la nueva contraseña"),
});

export async function POST(request: Request) {
  return responder(async () => {
    const cliente = await exigirCliente();
    const { actual, nueva } = await leerJson(request, esquema);
    const { token, expiraEn } = await cambiarPasswordCliente(cliente.clienteId, actual, nueva);
    await guardarCookieDeCliente(token, expiraEn);
    return { ok: true };
  });
}

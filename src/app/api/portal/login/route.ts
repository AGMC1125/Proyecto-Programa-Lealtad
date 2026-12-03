import { z } from "zod";
import { iniciarSesionCliente } from "@/application/portal/sesionPortal";
import { leerJson, responder } from "@/lib/http";
import { guardarCookieDeCliente } from "@/lib/sesionCliente";

const esquema = z.object({
  correo: z.string().trim().toLowerCase().email("El correo no tiene un formato válido"),
  password: z.string().min(1, "Escribe tu contraseña"),
});

export async function POST(request: Request) {
  return responder(async () => {
    const { correo, password } = await leerJson(request, esquema);
    const { token, expiraEn, debeCambiarPassword } = await iniciarSesionCliente(correo, password);
    await guardarCookieDeCliente(token, expiraEn);
    return { ok: true, debeCambiarPassword };
  });
}

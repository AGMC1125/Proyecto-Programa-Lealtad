import { z } from "zod";
import { iniciarSesion } from "@/application/auth/iniciarSesion";
import { leerJson, responder } from "@/lib/http";
import { guardarCookieDeSesion } from "@/lib/sesion";

const esquema = z.object({
  correo: z.string().trim().toLowerCase().email("El correo no tiene un formato válido"),
  password: z.string().min(1, "Escribe tu contraseña"),
});

export async function POST(request: Request) {
  return responder(async () => {
    const { correo, password } = await leerJson(request, esquema);
    const { token, expiraEn } = await iniciarSesion(correo, password);
    await guardarCookieDeSesion(token, expiraEn);
    return { ok: true };
  });
}

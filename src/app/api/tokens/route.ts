import { z } from "zod";
import { consultarTokens, generarTokenApi } from "@/application/tokens/tokensApi";
import { leerJson, responder } from "@/lib/http";
import { exigirPermiso } from "@/lib/sesion";

const esquema = z.object({ nombre: z.string().trim().min(2, "Ponle un nombre al token").max(60) });

export async function GET() {
  return responder(async () => {
    await exigirPermiso("gestionar_tokens");
    return consultarTokens();
  });
}

export async function POST(request: Request) {
  return responder(async () => {
    const actor = await exigirPermiso("gestionar_tokens");
    const { nombre } = await leerJson(request, esquema);
    return generarTokenApi(nombre, actor.id, actor.correo);
  }, 201);
}

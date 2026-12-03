import { z } from "zod";
import { altaDeUsuario, consultarUsuarios } from "@/application/usuarios/gestionUsuarios";
import { leerJson, responder } from "@/lib/http";
import { exigirPermiso } from "@/lib/sesion";

const esquema = z.object({
  nombre: z.string().trim().min(2, "El nombre es muy corto").max(80),
  correo: z.string().trim().toLowerCase().email("Correo inválido"),
  password: z.string().min(8, "La contraseña debe tener al menos 8 caracteres"),
  rolId: z.number().int().positive("Elige un rol"),
});

export async function GET() {
  return responder(async () => {
    await exigirPermiso("gestionar_usuarios");
    return consultarUsuarios();
  });
}

export async function POST(request: Request) {
  return responder(async () => {
    const actor = await exigirPermiso("gestionar_usuarios");
    return altaDeUsuario(await leerJson(request, esquema), actor.correo);
  }, 201);
}

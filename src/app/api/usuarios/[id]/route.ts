import { z } from "zod";
import { modificarUsuario } from "@/application/usuarios/gestionUsuarios";
import { idDeRuta, leerJson, responder } from "@/lib/http";
import { exigirPermiso } from "@/lib/sesion";

const esquema = z.object({
  nombre: z.string().trim().min(2).max(80).optional(),
  rolId: z.number().int().positive().optional(),
  activo: z.boolean().optional(),
  password: z.string().min(8, "La contraseña debe tener al menos 8 caracteres").optional(),
});

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  return responder(async () => {
    const actor = await exigirPermiso("gestionar_usuarios");
    await modificarUsuario(idDeRuta((await params).id), await leerJson(request, esquema), actor.correo);
    return { ok: true };
  });
}

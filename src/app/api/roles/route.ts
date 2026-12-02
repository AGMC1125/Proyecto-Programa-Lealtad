import { z } from "zod";
import { altaDeRol, consultarRoles } from "@/application/roles/gestionRoles";
import { leerJson, responder } from "@/lib/http";
import { PERMISOS } from "@/lib/permisos";
import { exigirPermiso } from "@/lib/sesion";

const esquema = z.object({
  nombre: z.string().trim().min(2, "El nombre es muy corto").max(60),
  permisos: z.array(z.enum(PERMISOS)),
});

export async function GET() {
  return responder(async () => {
    await exigirPermiso("gestionar_roles");
    return consultarRoles();
  });
}

export async function POST(request: Request) {
  return responder(async () => {
    const actor = await exigirPermiso("gestionar_roles");
    const { nombre, permisos } = await leerJson(request, esquema);
    return altaDeRol(nombre, permisos, actor.correo);
  }, 201);
}

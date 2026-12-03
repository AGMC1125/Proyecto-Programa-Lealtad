import { z } from "zod";
import { bajaDeRol, modificarRol } from "@/application/roles/gestionRoles";
import { idDeRuta, leerJson, responder } from "@/lib/http";
import { PERMISOS } from "@/lib/permisos";
import { exigirPermiso } from "@/lib/sesion";

const esquema = z.object({
  nombre: z.string().trim().min(2).max(60).optional(),
  permisos: z.array(z.enum(PERMISOS)).optional(),
});

type Contexto = { params: Promise<{ id: string }> };

export async function PATCH(request: Request, { params }: Contexto) {
  return responder(async () => {
    const actor = await exigirPermiso("gestionar_roles");
    await modificarRol(idDeRuta((await params).id), await leerJson(request, esquema), actor.correo);
    return { ok: true };
  });
}

export async function DELETE(_request: Request, { params }: Contexto) {
  return responder(async () => {
    const actor = await exigirPermiso("gestionar_roles");
    await bajaDeRol(idDeRuta((await params).id), actor.correo);
  });
}

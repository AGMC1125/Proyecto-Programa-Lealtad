import { z } from "zod";
import { importarProducto } from "@/application/recompensas/importarProductos";
import { leerJson, responder } from "@/lib/http";
import { exigirPermiso } from "@/lib/sesion";

const esquema = z.object({ productoId: z.number().int().positive("Indica el producto a importar") });

export async function POST(request: Request) {
  return responder(async () => {
    const actor = await exigirPermiso("gestionar_recompensas");
    return importarProducto((await leerJson(request, esquema)).productoId, actor.correo);
  }, 201);
}

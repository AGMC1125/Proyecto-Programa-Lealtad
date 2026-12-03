import { generarAccesoPortal } from "@/application/portal/accesoPortal";
import { idDeRuta, responder } from "@/lib/http";
import { exigirPermiso } from "@/lib/sesion";

// Genera o restablece el acceso del cliente; la contraseña temporal solo viaja en esta respuesta.
export async function POST(_request: Request, contexto: { params: Promise<{ id: string }> }) {
  return responder(async () => {
    const actor = await exigirPermiso("gestionar_acceso_portal");
    const { id } = await contexto.params;
    return generarAccesoPortal(idDeRuta(id), actor.correo);
  }, 201);
}

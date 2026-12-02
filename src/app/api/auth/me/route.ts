import { responder } from "@/lib/http";
import { exigirSesion } from "@/lib/sesion";

export async function GET() {
  return responder(() => exigirSesion());
}

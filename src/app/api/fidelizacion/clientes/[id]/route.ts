import { detalleParaValidacion } from "@/application/fidelizacion/consultasValidacion";
import { responderConToken, responderOpciones } from "@/lib/apiValidacion";
import { idDeRuta } from "@/lib/http";

export const OPTIONS = responderOpciones;

export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
  return responderConToken(request, async () => detalleParaValidacion(idDeRuta((await params).id)));
}

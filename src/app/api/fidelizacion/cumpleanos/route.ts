import { listaDeCumpleanos } from "@/application/fidelizacion/consultasValidacion";
import { responderConToken, responderOpciones } from "@/lib/apiValidacion";

export const OPTIONS = responderOpciones;

export async function GET(request: Request) {
  return responderConToken(request, listaDeCumpleanos);
}

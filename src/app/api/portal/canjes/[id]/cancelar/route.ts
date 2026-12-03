import { cancelarCanje } from "@/application/canjes/gestionCanjes";
import { idDeRuta, responder } from "@/lib/http";
import { exigirClienteActivo } from "@/lib/sesionCliente";

export async function POST(_request: Request, contexto: { params: Promise<{ id: string }> }) {
  return responder(async () => {
    const cliente = await exigirClienteActivo();
    const { id } = await contexto.params;
    // Con el id del cliente de la sesión, un canje ajeno responde igual que uno inexistente.
    await cancelarCanje(idDeRuta(id), `cliente:${cliente.clienteId}`, cliente.clienteId);
    return { ok: true };
  });
}

import { revocarToken } from "@/application/tokens/tokensApi";
import { idDeRuta, responder } from "@/lib/http";
import { exigirPermiso } from "@/lib/sesion";

export async function DELETE(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  return responder(async () => {
    const actor = await exigirPermiso("gestionar_tokens");
    await revocarToken(idDeRuta((await params).id), actor.correo);
  });
}

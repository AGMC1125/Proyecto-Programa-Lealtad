"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Boton } from "@/components/ui/Boton";
import { useDialogos } from "@/components/ui/dialogos/useDialogos";
import { pedirJson } from "@/lib/peticiones";

export function BotonRevocar({ tokenId }: { tokenId: number }) {
  const router = useRouter();
  const { confirmar, avisar } = useDialogos();
  const [cargando, setCargando] = useState(false);

  async function revocar() {
    const confirmado = await confirmar({
      titulo: "¿Revocar este token?",
      mensaje: "Las aplicaciones que lo usen dejarán de tener acceso a la API de inmediato. No se puede deshacer.",
      textoConfirmar: "Revocar",
      textoCancelar: "Cancelar",
      destructiva: true,
    });
    if (!confirmado) return;

    setCargando(true);
    const resultado = await pedirJson(`/api/tokens/${tokenId}`, "DELETE");
    setCargando(false);
    if (resultado.ok) avisar({ tipo: "exito", titulo: "Token revocado" });
    else avisar({ tipo: "error", titulo: "No se pudo revocar el token", mensaje: resultado.error });
    router.refresh();
  }

  return (
    <Boton variante="secundario" tamano="sm" onClick={revocar} cargando={cargando}>
      Revocar
    </Boton>
  );
}

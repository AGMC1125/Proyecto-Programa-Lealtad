"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Boton } from "@/components/ui/Boton";
import { useDialogos } from "@/components/ui/dialogos/useDialogos";
import { pedirJson } from "@/lib/peticiones";

export function BotonCancelarCanje({ canjeId }: { canjeId: number }) {
  const router = useRouter();
  const { confirmar, avisar } = useDialogos();
  const [cargando, setCargando] = useState(false);

  async function cancelar() {
    const confirmado = await confirmar({
      titulo: "¿Cancelar este canje?",
      mensaje: "Recuperarás tus puntos. Esta acción no se puede deshacer.",
      textoConfirmar: "Cancelar canje",
      textoCancelar: "Volver",
      destructiva: true,
    });
    if (!confirmado) return;

    setCargando(true);
    const resultado = await pedirJson(`/api/portal/canjes/${canjeId}/cancelar`, "POST");
    setCargando(false);
    if (resultado.ok) avisar({ tipo: "exito", titulo: "Canje cancelado", mensaje: "Tus puntos ya están de regreso en tu saldo." });
    else avisar({ tipo: "error", titulo: "No se pudo cancelar el canje", mensaje: resultado.error });
    router.refresh();
  }

  return (
    <Boton variante="secundario" tamano="sm" onClick={cancelar} cargando={cargando}>
      Cancelar canje
    </Boton>
  );
}

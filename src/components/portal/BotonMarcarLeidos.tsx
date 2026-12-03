"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { CheckCheck } from "lucide-react";
import { Boton } from "@/components/ui/Boton";
import { useDialogos } from "@/components/ui/dialogos/useDialogos";
import { pedirJson } from "@/lib/peticiones";

export function BotonMarcarLeidos() {
  const router = useRouter();
  const { avisar } = useDialogos();
  const [cargando, setCargando] = useState(false);

  async function marcar() {
    setCargando(true);
    const resultado = await pedirJson("/api/portal/notificaciones", "PATCH");
    setCargando(false);
    if (!resultado.ok) return avisar({ tipo: "error", titulo: "No se pudieron marcar los avisos", mensaje: resultado.error });
    router.refresh();
  }

  return (
    <Boton variante="secundario" onClick={marcar} cargando={cargando}>
      <CheckCheck className="size-4" aria-hidden />
      Marcar todos como leídos
    </Boton>
  );
}

"use client";

import { Copy } from "lucide-react";
import { Boton } from "@/components/ui/Boton";
import { useDialogos } from "@/components/ui/dialogos/useDialogos";

export function BotonCopiarMensaje({ mensaje }: { mensaje: string }) {
  const { avisar } = useDialogos();

  async function copiar() {
    try {
      await navigator.clipboard.writeText(mensaje);
    } catch {
      return avisar({ tipo: "error", titulo: "No se pudo copiar", mensaje: "Tu navegador no permitió copiar al portapapeles. Selecciona el texto y cópialo manualmente.", segundos: 6 });
    }
    avisar({ tipo: "exito", titulo: "Mensaje copiado", mensaje, segundos: 8 });
  }

  return (
    <Boton variante="secundario" tamano="sm" onClick={copiar}>
      <Copy className="size-3.5" aria-hidden />
      Copiar mensaje
    </Boton>
  );
}

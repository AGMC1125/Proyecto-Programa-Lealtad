"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Boton } from "@/components/ui/Boton";
import { useDialogos } from "@/components/ui/dialogos/useDialogos";
import { pedirJson } from "@/lib/peticiones";

type Accion = "entregar" | "aplicar-cupon" | "cancelar";

interface Props {
  canjeId: number;
  // Acción principal que corresponde al canje: los productos se entregan y los descuentos aplican su cupón.
  principal: "entregar" | "aplicar-cupon" | null;
  puedeCancelar: boolean;
}

const TEXTO_PRINCIPAL = { entregar: "Marcar entregado", "aplicar-cupon": "Aplicar cupón" };

const EXITO: Record<Accion, string> = {
  entregar: "El canje quedó marcado como entregado.",
  "aplicar-cupon": "El cupón quedó marcado como aplicado.",
  cancelar: "El canje se canceló y los puntos regresaron al cliente.",
};

export function AccionesCanje({ canjeId, principal, puedeCancelar }: Props) {
  const router = useRouter();
  const { confirmar, avisar } = useDialogos();
  const [enCurso, setEnCurso] = useState<Accion | null>(null);

  async function ejecutar(accion: Accion) {
    setEnCurso(accion);
    const resultado = await pedirJson(`/api/canjes/${canjeId}/${accion}`, "POST");
    setEnCurso(null);
    if (resultado.ok) avisar({ tipo: "exito", titulo: "Listo", mensaje: EXITO[accion] });
    else avisar({ tipo: "error", titulo: "No se pudo completar la acción", mensaje: resultado.error });
    router.refresh();
  }

  async function cancelar() {
    const confirmado = await confirmar({
      titulo: "¿Cancelar este canje?",
      mensaje: "Se devolverán los puntos al cliente y el stock a la recompensa. Esta acción no se puede deshacer.",
      textoConfirmar: "Cancelar canje",
      textoCancelar: "Volver",
      destructiva: true,
    });
    if (confirmado) await ejecutar("cancelar");
  }

  if (!principal && !puedeCancelar) return null;

  return (
    <div className="flex flex-wrap justify-end gap-2">
      {principal && (
        <Boton tamano="sm" onClick={() => ejecutar(principal)} cargando={enCurso === principal} disabled={enCurso !== null}>
          {TEXTO_PRINCIPAL[principal]}
        </Boton>
      )}
      {puedeCancelar && (
        <Boton variante="secundario" tamano="sm" onClick={cancelar} cargando={enCurso === "cancelar"} disabled={enCurso !== null}>
          Cancelar
        </Boton>
      )}
    </div>
  );
}

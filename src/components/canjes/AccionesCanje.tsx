"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Boton } from "@/components/ui/Boton";

type Accion = "entregar" | "aplicar-cupon" | "cancelar";

interface Props {
  canjeId: number;
  // Acción principal que corresponde al canje: los productos se entregan y los descuentos aplican su cupón.
  principal: "entregar" | "aplicar-cupon" | null;
  puedeCancelar: boolean;
}

const TEXTO_PRINCIPAL = { entregar: "Marcar entregado", "aplicar-cupon": "Aplicar cupón" };

export function AccionesCanje({ canjeId, principal, puedeCancelar }: Props) {
  const router = useRouter();
  const [confirmando, setConfirmando] = useState(false);
  const [enCurso, setEnCurso] = useState<Accion | null>(null);
  const [error, setError] = useState("");

  async function ejecutar(accion: Accion) {
    setEnCurso(accion);
    setError("");
    const respuesta = await fetch(`/api/canjes/${canjeId}/${accion}`, { method: "POST" });
    if (!respuesta.ok) {
      const cuerpo = await respuesta.json().catch(() => null);
      setError(cuerpo?.error ?? "No se pudo completar la acción");
    }
    setEnCurso(null);
    setConfirmando(false);
    router.refresh();
  }

  if (!principal && !puedeCancelar) return null;

  return (
    <div className="space-y-1">
      <div className="flex flex-wrap justify-end gap-2">
        {principal && !confirmando && (
          <Boton tamano="sm" onClick={() => ejecutar(principal)} cargando={enCurso === principal} disabled={enCurso !== null}>
            {TEXTO_PRINCIPAL[principal]}
          </Boton>
        )}
        {puedeCancelar && !confirmando && (
          <Boton variante="secundario" tamano="sm" onClick={() => setConfirmando(true)} disabled={enCurso !== null}>
            Cancelar
          </Boton>
        )}
        {confirmando && (
          <>
            <Boton variante="peligro" tamano="sm" onClick={() => ejecutar("cancelar")} cargando={enCurso === "cancelar"}>
              Sí, cancelar canje
            </Boton>
            <Boton variante="secundario" tamano="sm" onClick={() => setConfirmando(false)} disabled={enCurso !== null}>
              Volver
            </Boton>
          </>
        )}
      </div>
      {error && (
        <p role="alert" className="text-right text-xs text-peligro">
          {error}
        </p>
      )}
    </div>
  );
}

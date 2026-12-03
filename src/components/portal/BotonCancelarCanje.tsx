"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Boton } from "@/components/ui/Boton";

export function BotonCancelarCanje({ canjeId }: { canjeId: number }) {
  const router = useRouter();
  const [confirmando, setConfirmando] = useState(false);
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState("");

  async function cancelar() {
    setCargando(true);
    setError("");
    const respuesta = await fetch(`/api/portal/canjes/${canjeId}/cancelar`, { method: "POST" });
    if (respuesta.ok) {
      router.refresh();
      return;
    }
    const cuerpo = await respuesta.json().catch(() => null);
    setError(cuerpo?.error ?? "No se pudo cancelar el canje");
    setCargando(false);
    setConfirmando(false);
    router.refresh();
  }

  return (
    <div className="space-y-1">
      {confirmando ? (
        <div className="flex gap-2">
          <Boton variante="peligro" tamano="sm" onClick={cancelar} cargando={cargando}>
            Sí, cancelar
          </Boton>
          <Boton variante="secundario" tamano="sm" onClick={() => setConfirmando(false)} disabled={cargando}>
            Volver
          </Boton>
        </div>
      ) : (
        <Boton variante="secundario" tamano="sm" onClick={() => setConfirmando(true)}>
          Cancelar canje
        </Boton>
      )}
      {error && (
        <p role="alert" className="text-xs text-peligro">
          {error}
        </p>
      )}
    </div>
  );
}

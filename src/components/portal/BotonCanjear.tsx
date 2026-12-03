"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Boton } from "@/components/ui/Boton";

interface Props {
  recompensaId: number;
  puntos: number;
  motivoNoDisponible: string | null;
}

export function BotonCanjear({ recompensaId, puntos, motivoNoDisponible }: Props) {
  const router = useRouter();
  const [confirmando, setConfirmando] = useState(false);
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState("");
  const [codigo, setCodigo] = useState<string | null>(null);
  const [listo, setListo] = useState(false);

  async function canjear() {
    setCargando(true);
    setError("");
    const respuesta = await fetch("/api/portal/canjes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ recompensaId }),
    });
    const cuerpo = await respuesta.json().catch(() => null);
    setCargando(false);

    if (!respuesta.ok) {
      setError(cuerpo?.error ?? "No se pudo canjear. Intenta de nuevo.");
      setConfirmando(false);
      router.refresh();
      return;
    }
    setCodigo(cuerpo.cuponCodigo);
    setListo(true);
    router.refresh();
  }

  if (listo) {
    return (
      <p role="status" className="rounded-lg bg-green-50 px-3 py-2 text-sm text-exito">
        ¡Canje realizado! {codigo ? <>Tu cupón: <strong className="font-mono">{codigo}</strong></> : "Revisa «Mis canjes»."}
      </p>
    );
  }

  return (
    <div className="space-y-2">
      {confirmando ? (
        <div className="flex gap-2">
          <Boton className="flex-1" onClick={canjear} cargando={cargando}>
            Confirmar ({puntos.toLocaleString("es-MX")} pts)
          </Boton>
          <Boton variante="secundario" onClick={() => setConfirmando(false)} disabled={cargando}>
            Cancelar
          </Boton>
        </div>
      ) : (
        <Boton className="w-full" disabled={motivoNoDisponible !== null} onClick={() => setConfirmando(true)}>
          Canjear
        </Boton>
      )}
      {motivoNoDisponible && <p className="text-xs text-texto-suave">{motivoNoDisponible}</p>}
      {error && (
        <p role="alert" className="text-xs text-peligro">
          {error}
        </p>
      )}
    </div>
  );
}

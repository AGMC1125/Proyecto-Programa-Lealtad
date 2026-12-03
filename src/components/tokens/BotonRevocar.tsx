"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Boton } from "@/components/ui/Boton";
import { pedirJson } from "@/lib/peticiones";

export function BotonRevocar({ tokenId }: { tokenId: number }) {
  const router = useRouter();
  const [confirmando, setConfirmando] = useState(false);
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState("");

  async function revocar() {
    setCargando(true);
    const resultado = await pedirJson(`/api/tokens/${tokenId}`, "DELETE");
    setCargando(false);
    setConfirmando(false);
    if (!resultado.ok) setError(resultado.error);
    router.refresh();
  }

  return (
    <div className="space-y-1">
      {confirmando ? (
        <div className="flex justify-end gap-2">
          <Boton variante="peligro" tamano="sm" onClick={revocar} cargando={cargando}>
            Sí, revocar
          </Boton>
          <Boton variante="secundario" tamano="sm" onClick={() => setConfirmando(false)} disabled={cargando}>
            Volver
          </Boton>
        </div>
      ) : (
        <Boton variante="secundario" tamano="sm" onClick={() => setConfirmando(true)}>
          Revocar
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

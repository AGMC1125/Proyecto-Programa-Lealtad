"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Boton } from "@/components/ui/Boton";
import { pedirJson } from "@/lib/peticiones";

export function BotonEliminarRol({ rolId, alError }: { rolId: number; alError: (mensaje: string) => void }) {
  const router = useRouter();
  const [confirmando, setConfirmando] = useState(false);
  const [cargando, setCargando] = useState(false);

  async function eliminar() {
    setCargando(true);
    const resultado = await pedirJson(`/api/roles/${rolId}`, "DELETE");
    setCargando(false);
    setConfirmando(false);
    if (resultado.ok) router.refresh();
    else alError(resultado.error);
  }

  if (!confirmando) {
    return (
      <Boton type="button" variante="secundario" onClick={() => setConfirmando(true)}>
        Eliminar rol
      </Boton>
    );
  }
  return (
    <div className="flex gap-2">
      <Boton type="button" variante="peligro" onClick={eliminar} cargando={cargando}>
        Sí, eliminar
      </Boton>
      <Boton type="button" variante="secundario" onClick={() => setConfirmando(false)} disabled={cargando}>
        Volver
      </Boton>
    </div>
  );
}

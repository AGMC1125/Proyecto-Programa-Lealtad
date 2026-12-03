"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Boton } from "@/components/ui/Boton";
import { useDialogos } from "@/components/ui/dialogos/useDialogos";
import { pedirJson } from "@/lib/peticiones";

export function BotonEliminarRol({ rolId }: { rolId: number }) {
  const router = useRouter();
  const { confirmar, avisar } = useDialogos();
  const [cargando, setCargando] = useState(false);

  async function eliminar() {
    const confirmado = await confirmar({
      titulo: "¿Eliminar este rol?",
      mensaje: "El rol se borrará de forma permanente. Solo es posible porque no tiene usuarios asignados.",
      textoConfirmar: "Eliminar",
      textoCancelar: "Cancelar",
      destructiva: true,
    });
    if (!confirmado) return;

    setCargando(true);
    const resultado = await pedirJson(`/api/roles/${rolId}`, "DELETE");
    setCargando(false);
    if (resultado.ok) avisar({ tipo: "exito", titulo: "Rol eliminado" });
    else avisar({ tipo: "error", titulo: "No se pudo eliminar el rol", mensaje: resultado.error });
    router.refresh();
  }

  return (
    <Boton type="button" variante="secundario" onClick={eliminar} cargando={cargando}>
      Eliminar rol
    </Boton>
  );
}

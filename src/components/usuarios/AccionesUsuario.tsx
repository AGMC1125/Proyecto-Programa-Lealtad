"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Boton } from "@/components/ui/Boton";
import { useDialogos } from "@/components/ui/dialogos/useDialogos";
import { pedirJson } from "@/lib/peticiones";

interface Props {
  usuarioId: number;
  rolId: number;
  activo: boolean;
  roles: { id: number; nombre: string }[];
}

export function AccionesUsuario({ usuarioId, rolId, activo, roles }: Props) {
  const router = useRouter();
  const { confirmar, avisar } = useDialogos();
  const [cargando, setCargando] = useState(false);

  async function cambiar(cambios: { rolId?: number; activo?: boolean }, exito: string) {
    setCargando(true);
    const resultado = await pedirJson(`/api/usuarios/${usuarioId}`, "PATCH", cambios);
    setCargando(false);
    if (resultado.ok) avisar({ tipo: "exito", titulo: exito });
    else avisar({ tipo: "error", titulo: "No se pudo actualizar el usuario", mensaje: resultado.error });
    router.refresh();
  }

  async function alternarActivo() {
    if (activo) {
      const confirmado = await confirmar({
        titulo: "¿Desactivar este usuario?",
        mensaje: "No podrá iniciar sesión mientras esté desactivado. Puedes reactivarlo cuando quieras.",
        textoConfirmar: "Desactivar",
        textoCancelar: "Cancelar",
        destructiva: true,
      });
      if (!confirmado) return;
    }
    await cambiar({ activo: !activo }, activo ? "Usuario desactivado" : "Usuario activado");
  }

  return (
    <div className="flex flex-wrap items-center gap-2">
      <select
        aria-label="Rol del usuario"
        value={rolId}
        disabled={cargando}
        onChange={(e) => cambiar({ rolId: Number(e.target.value) }, "Rol actualizado")}
        className="h-8 rounded-lg border border-borde bg-superficie px-2 text-xs text-texto"
      >
        {roles.map((r) => (
          <option key={r.id} value={r.id}>
            {r.nombre}
          </option>
        ))}
      </select>
      <Boton variante="secundario" tamano="sm" disabled={cargando} onClick={alternarActivo}>
        {activo ? "Desactivar" : "Activar"}
      </Boton>
    </div>
  );
}

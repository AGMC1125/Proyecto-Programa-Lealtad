"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Boton } from "@/components/ui/Boton";
import { pedirJson } from "@/lib/peticiones";

interface Props {
  usuarioId: number;
  rolId: number;
  activo: boolean;
  roles: { id: number; nombre: string }[];
}

export function AccionesUsuario({ usuarioId, rolId, activo, roles }: Props) {
  const router = useRouter();
  const [error, setError] = useState("");
  const [cargando, setCargando] = useState(false);

  async function cambiar(cambios: { rolId?: number; activo?: boolean }) {
    setCargando(true);
    setError("");
    const resultado = await pedirJson(`/api/usuarios/${usuarioId}`, "PATCH", cambios);
    setCargando(false);
    if (!resultado.ok) setError(resultado.error);
    router.refresh();
  }

  return (
    <div className="space-y-1">
      <div className="flex flex-wrap items-center gap-2">
        <select
          aria-label="Rol del usuario"
          value={rolId}
          disabled={cargando}
          onChange={(e) => cambiar({ rolId: Number(e.target.value) })}
          className="h-8 rounded-lg border border-borde bg-superficie px-2 text-xs text-texto"
        >
          {roles.map((r) => (
            <option key={r.id} value={r.id}>
              {r.nombre}
            </option>
          ))}
        </select>
        <Boton variante="secundario" tamano="sm" disabled={cargando} onClick={() => cambiar({ activo: !activo })}>
          {activo ? "Desactivar" : "Activar"}
        </Boton>
      </div>
      {error && (
        <p role="alert" className="max-w-64 whitespace-normal text-xs text-peligro">
          {error}
        </p>
      )}
    </div>
  );
}

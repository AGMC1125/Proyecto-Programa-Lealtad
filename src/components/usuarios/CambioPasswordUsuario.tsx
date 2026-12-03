"use client";

import { useState, type FormEvent } from "react";
import { Boton } from "@/components/ui/Boton";
import { useDialogos } from "@/components/ui/dialogos/useDialogos";
import { pedirJson } from "@/lib/peticiones";

export function CambioPasswordUsuario({ usuarioId }: { usuarioId: number }) {
  const { avisar } = useDialogos();
  const [abierto, setAbierto] = useState(false);
  const [cargando, setCargando] = useState(false);

  async function guardar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    const password = new FormData(evento.currentTarget).get("password");
    setCargando(true);
    const resultado = await pedirJson(`/api/usuarios/${usuarioId}`, "PATCH", { password });
    setCargando(false);
    if (!resultado.ok) return avisar({ tipo: "error", titulo: "No se pudo cambiar la contraseña", mensaje: resultado.error });
    avisar({ tipo: "exito", titulo: "Contraseña actualizada", mensaje: "Las sesiones abiertas de este usuario se cerraron." });
    setAbierto(false);
  }

  if (!abierto) {
    return (
      <Boton variante="fantasma" tamano="sm" onClick={() => setAbierto(true)}>
        Cambiar contraseña
      </Boton>
    );
  }
  return (
    <form onSubmit={guardar} className="flex gap-2">
      <input
        name="password"
        type="password"
        autoComplete="new-password"
        aria-label="Nueva contraseña"
        placeholder="Nueva contraseña"
        required
        className="h-8 w-40 rounded-lg border border-borde bg-superficie px-2 text-xs"
      />
      <Boton type="submit" tamano="sm" cargando={cargando}>
        Guardar
      </Boton>
      <Boton type="button" variante="secundario" tamano="sm" onClick={() => setAbierto(false)}>
        Cancelar
      </Boton>
    </form>
  );
}

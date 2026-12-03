"use client";

import { useState, type FormEvent } from "react";
import { Boton } from "@/components/ui/Boton";
import { pedirJson } from "@/lib/peticiones";

export function CambioPasswordUsuario({ usuarioId }: { usuarioId: number }) {
  const [abierto, setAbierto] = useState(false);
  const [cargando, setCargando] = useState(false);
  const [mensaje, setMensaje] = useState<{ texto: string; error: boolean } | null>(null);

  async function guardar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    const password = new FormData(evento.currentTarget).get("password");
    setCargando(true);
    const resultado = await pedirJson(`/api/usuarios/${usuarioId}`, "PATCH", { password });
    setCargando(false);
    if (!resultado.ok) return setMensaje({ texto: resultado.error, error: true });
    setMensaje({ texto: "Contraseña actualizada; sus sesiones se cerraron", error: false });
    setAbierto(false);
  }

  return (
    <div className="space-y-1">
      {abierto ? (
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
      ) : (
        <Boton variante="fantasma" tamano="sm" onClick={() => setAbierto(true)}>
          Cambiar contraseña
        </Boton>
      )}
      {mensaje && (
        <p role={mensaje.error ? "alert" : "status"} className={`max-w-64 whitespace-normal text-xs ${mensaje.error ? "text-peligro" : "text-exito"}`}>
          {mensaje.texto}
        </p>
      )}
    </div>
  );
}

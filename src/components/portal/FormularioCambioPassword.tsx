"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { Boton } from "@/components/ui/Boton";
import { CampoTexto } from "@/components/ui/CampoTexto";

export function FormularioCambioPassword() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [cargando, setCargando] = useState(false);

  async function enviar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    const datos = new FormData(evento.currentTarget);
    if (datos.get("nueva") !== datos.get("confirmar")) {
      setError("La confirmación no coincide con la nueva contraseña");
      return;
    }
    setError("");
    setCargando(true);

    const respuesta = await fetch("/api/portal/password", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ actual: datos.get("actual"), nueva: datos.get("nueva") }),
    });

    if (respuesta.ok) {
      router.replace("/portal");
      router.refresh();
      return;
    }
    const cuerpo = await respuesta.json().catch(() => null);
    setError(cuerpo?.error ?? "No se pudo cambiar la contraseña. Intenta de nuevo.");
    setCargando(false);
  }

  return (
    <form onSubmit={enviar} className="space-y-5" noValidate>
      <CampoTexto name="actual" etiqueta="Contraseña temporal" type="password" autoComplete="current-password" required />
      <CampoTexto name="nueva" etiqueta="Nueva contraseña" type="password" autoComplete="new-password" required />
      <CampoTexto name="confirmar" etiqueta="Confirmar nueva contraseña" type="password" autoComplete="new-password" required />
      <p className="text-xs text-texto-suave">Mínimo 10 caracteres, con letras y números.</p>
      <p role="alert" aria-live="polite" className={`rounded-lg bg-red-50 px-3 py-2 text-sm text-peligro ${error ? "" : "hidden"}`}>
        {error}
      </p>
      <Boton type="submit" tamano="lg" className="w-full" cargando={cargando}>
        Guardar contraseña
      </Boton>
    </form>
  );
}

"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { Boton } from "@/components/ui/Boton";
import { CampoTexto } from "@/components/ui/CampoTexto";
import { useDialogos } from "@/components/ui/dialogos/useDialogos";
import { motivoPasswordInvalida } from "@/domain/password";
import { pedirJson } from "@/lib/peticiones";

export function FormularioCambioPassword() {
  const router = useRouter();
  const { avisar } = useDialogos();
  const [error, setError] = useState("");
  const [cargando, setCargando] = useState(false);

  async function enviar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    const datos = new FormData(evento.currentTarget);
    const actual = String(datos.get("actual") ?? "");
    const nueva = String(datos.get("nueva") ?? "");
    const errorLocal = !actual
      ? "Escribe la contraseña temporal que te entregaron"
      : (motivoPasswordInvalida(nueva, actual) ?? (nueva !== datos.get("confirmar") ? "La confirmación no coincide con la nueva contraseña" : null));
    if (errorLocal) {
      setError(errorLocal);
      return;
    }
    setError("");
    setCargando(true);

    const resultado = await pedirJson("/api/portal/password", "POST", { actual, nueva });
    if (resultado.ok) {
      avisar({ tipo: "exito", titulo: "Contraseña actualizada", mensaje: "Ya puedes usar tu cuenta del portal." });
      router.replace("/portal");
      router.refresh();
      return;
    }
    avisar({ tipo: "error", titulo: "No se pudo cambiar la contraseña", mensaje: resultado.error });
    setCargando(false);
  }

  return (
    <form onSubmit={enviar} className="space-y-5" noValidate>
      <CampoTexto name="actual" etiqueta="Contraseña temporal" type="password" autoComplete="current-password" required />
      <CampoTexto name="nueva" etiqueta="Nueva contraseña" type="password" autoComplete="new-password" required />
      <CampoTexto name="confirmar" etiqueta="Confirmar nueva contraseña" type="password" autoComplete="new-password" required />
      <p className="text-xs text-texto-suave">Mínimo 10 caracteres, con letras y números.</p>
      <p role="alert" aria-live="polite" className={`rounded-lg bg-peligro-fondo px-3 py-2 text-sm text-peligro ${error ? "" : "hidden"}`}>
        {error}
      </p>
      <Boton type="submit" tamano="lg" className="w-full" cargando={cargando}>
        Guardar contraseña
      </Boton>
    </form>
  );
}

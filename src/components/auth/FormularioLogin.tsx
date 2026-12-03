"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { Eye, EyeOff } from "lucide-react";
import { Boton } from "@/components/ui/Boton";
import { CampoTexto } from "@/components/ui/CampoTexto";

export function FormularioLogin({ destino = "/resumen", endpoint = "/api/auth/login" }: { destino?: string; endpoint?: string }) {
  const router = useRouter();
  const [verPassword, setVerPassword] = useState(false);
  const [error, setError] = useState("");
  const [cargando, setCargando] = useState(false);

  async function enviar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    const datos = new FormData(evento.currentTarget);
    setError("");
    setCargando(true);

    const respuesta = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ correo: datos.get("correo"), password: datos.get("password") }),
    });

    if (respuesta.ok) {
      router.replace(destino);
      router.refresh();
      return;
    }
    const cuerpo = await respuesta.json().catch(() => null);
    setError(cuerpo?.error ?? "No se pudo iniciar sesión. Intenta de nuevo.");
    setCargando(false);
  }

  return (
    <form onSubmit={enviar} className="space-y-5" noValidate>
      <CampoTexto name="correo" etiqueta="Correo electrónico" type="email" autoComplete="email" placeholder="nombre@empresa.com" required />
      <CampoTexto
        name="password"
        etiqueta="Contraseña"
        type={verPassword ? "text" : "password"}
        autoComplete="current-password"
        required
        derecha={
          <button
            type="button"
            onClick={() => setVerPassword((visible) => !visible)}
            aria-label={verPassword ? "Ocultar contraseña" : "Mostrar contraseña"}
            className="rounded-md p-2 text-texto-suave hover:text-texto"
          >
            {verPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
          </button>
        }
      />
      <p role="alert" aria-live="polite" className={`rounded-lg bg-red-50 px-3 py-2 text-sm text-peligro ${error ? "" : "hidden"}`}>
        {error}
      </p>
      <Boton type="submit" tamano="lg" className="w-full" cargando={cargando}>
        Iniciar sesión
      </Boton>
    </form>
  );
}

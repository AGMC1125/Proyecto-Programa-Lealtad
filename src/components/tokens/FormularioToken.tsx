"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { Boton } from "@/components/ui/Boton";
import { CampoTexto } from "@/components/ui/CampoTexto";
import { useDialogos } from "@/components/ui/dialogos/useDialogos";
import { pedirJson } from "@/lib/peticiones";

export function FormularioToken() {
  const router = useRouter();
  const { avisar } = useDialogos();
  const [cargando, setCargando] = useState(false);
  const [token, setToken] = useState<string | null>(null);

  async function generar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    const formulario = evento.currentTarget;
    setToken(null);
    setCargando(true);
    const resultado = await pedirJson<{ token: string }>("/api/tokens", "POST", { nombre: new FormData(formulario).get("nombre") });
    setCargando(false);
    if (!resultado.ok) return avisar({ tipo: "error", titulo: "No se pudo generar el token", mensaje: resultado.error });
    setToken(resultado.datos.token);
    formulario.reset();
    router.refresh();
  }

  async function copiar(valor: string) {
    try {
      await navigator.clipboard.writeText(valor);
      avisar({ tipo: "exito", titulo: "Token copiado" });
    } catch {
      avisar({ tipo: "error", titulo: "No se pudo copiar", mensaje: "Selecciona el token y cópialo manualmente." });
    }
  }

  return (
    <div className="space-y-4 p-5">
      <form onSubmit={generar} className="flex flex-wrap items-end gap-3" noValidate>
        <div className="min-w-64 flex-1">
          <CampoTexto name="nombre" etiqueta="Nombre del token (para qué se usará)" required />
        </div>
        <Boton type="submit" cargando={cargando}>
          Generar token
        </Boton>
      </form>
      {token && (
        <div role="status" className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm">
          <p className="font-medium text-amber-900">Copia el token ahora. No se volverá a mostrar.</p>
          <p className="mt-2 break-all font-mono text-amber-900">{token}</p>
          <Boton variante="secundario" tamano="sm" className="mt-3" onClick={() => copiar(token)}>
            Copiar
          </Boton>
        </div>
      )}
    </div>
  );
}

"use client";

import { useState, type ChangeEvent } from "react";
import { ImagePlus } from "lucide-react";

interface Props {
  url: string | null;
  alCambiar: (url: string) => void;
}

export function SubidaFoto({ url, alCambiar }: Props) {
  const [subiendo, setSubiendo] = useState(false);
  const [error, setError] = useState("");

  async function subir(evento: ChangeEvent<HTMLInputElement>) {
    const archivo = evento.target.files?.[0];
    if (!archivo) return;
    setSubiendo(true);
    setError("");
    const datos = new FormData();
    datos.set("foto", archivo);
    const respuesta = await fetch("/api/recompensas/foto", { method: "POST", body: datos });
    const cuerpo = await respuesta.json().catch(() => null);
    setSubiendo(false);
    if (respuesta.ok) alCambiar(cuerpo.url);
    else setError(cuerpo?.error ?? "No se pudo subir la foto");
  }

  return (
    <div>
      <p className="mb-1.5 text-sm font-medium text-texto">Foto</p>
      <label className="flex h-40 cursor-pointer items-center justify-center overflow-hidden rounded-xl border border-dashed border-borde bg-fondo/50 text-sm text-texto-suave hover:border-marca-500">
        {url ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={url} alt="Vista previa de la recompensa" className="size-full object-cover" />
        ) : (
          <span className="flex flex-col items-center gap-2">
            <ImagePlus className="size-6" aria-hidden />
            {subiendo ? "Subiendo…" : "Elegir foto (JPG, PNG o WEBP, máximo 2 MB)"}
          </span>
        )}
        <input type="file" accept="image/jpeg,image/png,image/webp" className="sr-only" onChange={subir} />
      </label>
      {error && (
        <p role="alert" className="mt-1 text-xs text-peligro">
          {error}
        </p>
      )}
    </div>
  );
}

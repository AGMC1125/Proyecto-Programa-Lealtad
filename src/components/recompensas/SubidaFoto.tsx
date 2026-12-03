"use client";

import { useState, type ChangeEvent } from "react";
import { ImagePlus } from "lucide-react";
import { useDialogos } from "@/components/ui/dialogos/useDialogos";
import { pedirFormulario } from "@/lib/peticiones";

interface Props {
  url: string | null;
  alCambiar: (url: string) => void;
}

export function SubidaFoto({ url, alCambiar }: Props) {
  const [subiendo, setSubiendo] = useState(false);
  const { avisar } = useDialogos();

  async function subir(evento: ChangeEvent<HTMLInputElement>) {
    const archivo = evento.target.files?.[0];
    if (!archivo) return;
    setSubiendo(true);
    const datos = new FormData();
    datos.set("foto", archivo);
    const resultado = await pedirFormulario<{ url: string }>("/api/recompensas/foto", datos);
    setSubiendo(false);
    if (resultado.ok) alCambiar(resultado.datos.url);
    else avisar({ tipo: "error", titulo: "No se pudo subir la foto", mensaje: resultado.error });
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
    </div>
  );
}

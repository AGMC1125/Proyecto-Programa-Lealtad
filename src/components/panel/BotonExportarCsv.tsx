"use client";

import { useState } from "react";
import { Download } from "lucide-react";
import { Boton } from "@/components/ui/Boton";
import { useDialogos } from "@/components/ui/dialogos/useDialogos";
import { descargarArchivo } from "@/lib/peticiones";

export function BotonExportarCsv({ reporte }: { reporte: string }) {
  const { avisar } = useDialogos();
  const [cargando, setCargando] = useState(false);

  async function exportar() {
    setCargando(true);
    const resultado = await descargarArchivo(`/api/reportes/${reporte}`, `${reporte}.csv`);
    setCargando(false);
    if (resultado.ok) avisar({ tipo: "exito", titulo: "Descarga lista", mensaje: `Se guardó el archivo ${reporte}.csv.` });
    else avisar({ tipo: "error", titulo: "No se pudo exportar el reporte", mensaje: resultado.error });
  }

  return (
    <Boton variante="secundario" onClick={exportar} cargando={cargando}>
      <Download className="size-4" aria-hidden />
      Exportar CSV
    </Boton>
  );
}

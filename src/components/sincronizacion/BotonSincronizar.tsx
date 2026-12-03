"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { RefreshCw } from "lucide-react";
import { Boton } from "@/components/ui/Boton";
import { useDialogos } from "@/components/ui/dialogos/useDialogos";
import { formatoNumero } from "@/lib/formato";
import { pedirJson } from "@/lib/peticiones";

// La sincronización completa tarda cerca de 30 s; el límite normal de 25 s la cortaría.
const ESPERA_SINCRONIZACION_MS = 120_000;

interface Resumen {
  clientes: number;
  pedidos: number;
  pagos: number;
  inconsistencias: number;
}

export function BotonSincronizar() {
  const router = useRouter();
  const { avisar } = useDialogos();
  const [cargando, setCargando] = useState(false);

  async function sincronizar() {
    setCargando(true);
    const resultado = await pedirJson<Resumen>("/api/sincronizaciones", "POST", undefined, ESPERA_SINCRONIZACION_MS);
    setCargando(false);
    if (resultado.ok) {
      const r = resultado.datos;
      avisar({
        tipo: "exito",
        titulo: "Sincronización completada",
        mensaje: `${formatoNumero(r.clientes)} clientes, ${formatoNumero(r.pedidos)} pedidos, ${formatoNumero(r.pagos)} pagos y ${formatoNumero(r.inconsistencias)} inconsistencias.`,
        segundos: 6,
      });
    } else {
      avisar({ tipo: "error", titulo: "No se pudo sincronizar", mensaje: resultado.error });
    }
    router.refresh();
  }

  return (
    <div className="space-y-2 sm:text-right">
      <Boton onClick={sincronizar} cargando={cargando}>
        <RefreshCw className="size-4" aria-hidden />
        {cargando ? "Sincronizando…" : "Sincronizar ahora"}
      </Boton>
      {cargando && <p className="text-xs text-texto-suave">Descarga todos los datos de la fuente; puede tardar cerca de un minuto.</p>}
    </div>
  );
}

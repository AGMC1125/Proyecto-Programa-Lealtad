"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { RefreshCw } from "lucide-react";
import { Boton } from "@/components/ui/Boton";
import { formatoNumero } from "@/lib/formato";
import { pedirJson } from "@/lib/peticiones";

interface Resumen {
  clientes: number;
  pedidos: number;
  pagos: number;
  inconsistencias: number;
}

export function BotonSincronizar() {
  const router = useRouter();
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState("");
  const [resumen, setResumen] = useState<Resumen | null>(null);

  async function sincronizar() {
    setCargando(true);
    setError("");
    setResumen(null);
    const resultado = await pedirJson<Resumen>("/api/sincronizaciones", "POST");
    setCargando(false);
    if (resultado.ok) setResumen(resultado.datos);
    else setError(resultado.error);
    router.refresh();
  }

  return (
    <div className="space-y-2 sm:text-right">
      <Boton onClick={sincronizar} cargando={cargando}>
        <RefreshCw className="size-4" aria-hidden />
        {cargando ? "Sincronizando…" : "Sincronizar ahora"}
      </Boton>
      {cargando && <p className="text-xs text-texto-suave">Descarga todos los datos de la fuente; puede tardar cerca de un minuto.</p>}
      {resumen && (
        <p role="status" className="text-xs text-exito">
          Listo: {formatoNumero(resumen.clientes)} clientes, {formatoNumero(resumen.pedidos)} pedidos, {formatoNumero(resumen.pagos)} pagos y{" "}
          {formatoNumero(resumen.inconsistencias)} inconsistencias.
        </p>
      )}
      {error && (
        <p role="alert" className="text-xs text-peligro">
          {error}
        </p>
      )}
    </div>
  );
}

"use client";

import { useState } from "react";
import { KeyRound } from "lucide-react";
import { Boton } from "@/components/ui/Boton";
import { Insignia } from "@/components/ui/Insignia";
import { useDialogos } from "@/components/ui/dialogos/useDialogos";
import { EncabezadoTarjeta, Tarjeta } from "@/components/ui/Tarjeta";
import { pedirJson } from "@/lib/peticiones";

const ESTADOS = {
  sin_acceso: { texto: "Sin acceso", tono: "neutro" },
  pendiente_cambio: { texto: "Pendiente de cambio de contraseña", tono: "aviso" },
  activa: { texto: "Activa", tono: "exito" },
} as const;

interface Props {
  clienteId: number;
  estado: keyof typeof ESTADOS;
}

export function AccesoPortal({ clienteId, estado }: Props) {
  const { avisar, confirmar } = useDialogos();
  const [estadoActual, setEstadoActual] = useState(estado);
  const [cargando, setCargando] = useState(false);
  const [temporal, setTemporal] = useState<{ correo: string; password: string } | null>(null);

  async function generar() {
    if (estadoActual !== "sin_acceso") {
      const confirmado = await confirmar({
        titulo: "¿Restablecer el acceso?",
        mensaje: "Se generará una contraseña temporal nueva y la anterior dejará de funcionar.",
        textoConfirmar: "Restablecer",
        textoCancelar: "Cancelar",
        destructiva: true,
      });
      if (!confirmado) return;
    }
    setCargando(true);
    const resultado = await pedirJson<{ correo: string; passwordTemporal: string }>(`/api/clientes/${clienteId}/acceso-portal`, "POST");
    setCargando(false);
    if (!resultado.ok) return avisar({ tipo: "error", titulo: "No se pudo generar el acceso", mensaje: resultado.error });
    setTemporal({ correo: resultado.datos.correo, password: resultado.datos.passwordTemporal });
    setEstadoActual("pendiente_cambio");
  }

  return (
    <Tarjeta>
      <EncabezadoTarjeta titulo="Acceso al portal" descripcion="Cuenta del cliente para ver y canjear sus puntos" />
      <div className="space-y-4 p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Insignia tono={ESTADOS[estadoActual].tono}>{ESTADOS[estadoActual].texto}</Insignia>
          <Boton variante="secundario" onClick={generar} cargando={cargando}>
            <KeyRound className="size-4" aria-hidden />
            {estadoActual === "sin_acceso" ? "Generar acceso" : "Restablecer acceso"}
          </Boton>
        </div>
        {temporal && (
          <div role="status" className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm">
            <p className="font-medium text-amber-900">Entrega estos datos al cliente. La contraseña no se volverá a mostrar.</p>
            <p className="mt-2 text-amber-900">
              Correo: <strong>{temporal.correo}</strong>
            </p>
            <p className="text-amber-900">
              Contraseña temporal: <strong className="font-mono text-base">{temporal.password}</strong>
            </p>
          </div>
        )}
      </div>
    </Tarjeta>
  );
}

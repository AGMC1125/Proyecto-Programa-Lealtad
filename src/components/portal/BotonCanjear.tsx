"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Boton } from "@/components/ui/Boton";
import { useDialogos } from "@/components/ui/dialogos/useDialogos";
import { pedirJson } from "@/lib/peticiones";

interface Props {
  recompensaId: number;
  puntos: number;
  motivoNoDisponible: string | null;
}

export function BotonCanjear({ recompensaId, puntos, motivoNoDisponible }: Props) {
  const router = useRouter();
  const { confirmar, avisar } = useDialogos();
  const [cargando, setCargando] = useState(false);
  const [codigo, setCodigo] = useState<string | null>(null);
  const [listo, setListo] = useState(false);

  async function canjear() {
    const puntosTexto = puntos.toLocaleString("es-MX");
    const confirmado = await confirmar({
      titulo: `¿Canjear por ${puntosTexto} puntos?`,
      mensaje: "Los puntos se descontarán de tu saldo.",
      textoConfirmar: "Canjear",
      textoCancelar: "Cancelar",
    });
    if (!confirmado) return;

    setCargando(true);
    const resultado = await pedirJson<{ cuponCodigo: string | null }>("/api/portal/canjes", "POST", { recompensaId });
    setCargando(false);

    if (!resultado.ok) {
      avisar({ tipo: "error", titulo: "No se pudo realizar el canje", mensaje: resultado.error });
      router.refresh();
      return;
    }
    const cupon = resultado.datos.cuponCodigo;
    setCodigo(cupon);
    setListo(true);
    avisar({ tipo: "exito", titulo: "¡Canje realizado!", mensaje: cupon ? `Tu cupón: ${cupon}` : "Revisa «Mis canjes» para ver su estado.", segundos: 6 });
    router.refresh();
  }

  if (listo) {
    return (
      <p role="status" className="rounded-lg bg-exito-fondo px-3 py-2 text-sm text-exito">
        ¡Canje realizado! {codigo ? <>Tu cupón: <strong className="font-mono">{codigo}</strong></> : "Revisa «Mis canjes»."}
      </p>
    );
  }

  return (
    <div className="space-y-2">
      <Boton className="w-full" disabled={motivoNoDisponible !== null} onClick={canjear} cargando={cargando}>
        Canjear
      </Boton>
      {motivoNoDisponible && <p className="text-xs text-texto-suave">{motivoNoDisponible}</p>}
    </div>
  );
}

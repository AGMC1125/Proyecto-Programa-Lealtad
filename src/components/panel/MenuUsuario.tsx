"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { LogOut } from "lucide-react";
import { Boton } from "@/components/ui/Boton";
import { useDialogos } from "@/components/ui/dialogos/useDialogos";
import { pedirJson } from "@/lib/peticiones";

export function MenuUsuario({ nombre, rol }: { nombre: string; rol: string }) {
  const router = useRouter();
  const { avisar } = useDialogos();
  const [saliendo, setSaliendo] = useState(false);

  async function cerrarSesion() {
    setSaliendo(true);
    const resultado = await pedirJson("/api/auth/logout", "POST");
    if (!resultado.ok) {
      avisar({ tipo: "error", titulo: "No se pudo cerrar la sesión", mensaje: resultado.error });
      setSaliendo(false);
      return;
    }
    router.replace("/login");
    router.refresh();
  }

  return (
    <div className="flex items-center gap-3">
      <div className="hidden text-right sm:block">
        <p className="text-sm font-medium leading-tight text-texto">{nombre}</p>
        <p className="text-xs text-texto-suave">{rol}</p>
      </div>
      <span className="flex size-9 items-center justify-center rounded-full bg-marca-100 text-sm font-semibold text-marca-700" aria-hidden>
        {nombre.charAt(0).toUpperCase()}
      </span>
      <Boton variante="secundario" tamano="sm" onClick={cerrarSesion} cargando={saliendo} aria-label="Cerrar sesión">
        <LogOut className="size-4" aria-hidden />
        <span className="hidden sm:inline">Salir</span>
      </Boton>
    </div>
  );
}

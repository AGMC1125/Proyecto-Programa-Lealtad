"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { LogOut } from "lucide-react";
import { Boton } from "@/components/ui/Boton";

export function MenuCliente({ nombre }: { nombre: string }) {
  const router = useRouter();
  const [saliendo, setSaliendo] = useState(false);

  async function cerrarSesion() {
    setSaliendo(true);
    await fetch("/api/portal/logout", { method: "POST" });
    router.replace("/portal/login");
    router.refresh();
  }

  return (
    <div className="flex items-center gap-3">
      <p className="hidden text-sm font-medium text-texto sm:block">{nombre}</p>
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

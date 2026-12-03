import type { ReactNode } from "react";
import { cantidadSinLeer } from "@/application/portal/avisosPortal";
import { BotonTema } from "@/components/ui/BotonTema";
import { Logo } from "@/components/ui/Logo";
import { requerirCliente } from "@/lib/paginasCliente";
import { MenuCliente } from "./MenuCliente";
import { NavPortal } from "./NavPortal";

export async function MarcoPortal({ children }: { children: ReactNode }) {
  const cliente = await requerirCliente();
  const avisosSinLeer = await cantidadSinLeer(cliente.clienteId);
  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-10 border-b border-borde bg-superficie/90 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-4 px-4 sm:px-6">
          <div className="hidden md:block">
            <Logo />
          </div>
          <NavPortal avisosSinLeer={avisosSinLeer} />
          <div className="flex items-center gap-2">
            <BotonTema className="text-texto-suave hover:bg-marca-50" />
            <MenuCliente nombre={cliente.nombre} />
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-5xl px-4 py-6 sm:px-6 sm:py-8">{children}</main>
    </div>
  );
}

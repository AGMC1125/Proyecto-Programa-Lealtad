import type { ReactNode } from "react";
import { BotonTema } from "@/components/ui/BotonTema";
import { Logo } from "@/components/ui/Logo";
import { requerirUsuario } from "@/lib/paginas";
import { MenuUsuario } from "./MenuUsuario";
import { NavEnlaces } from "./NavEnlaces";
import { ENLACES } from "./navegacion";

export async function MarcoPanel({ children }: { children: ReactNode }) {
  const usuario = await requerirUsuario();
  const enlaces = ENLACES.filter(({ permiso }) => usuario.permisos.includes(permiso));

  return (
    <div className="min-h-screen lg:grid lg:grid-cols-[16rem_1fr]">
      <aside className="hidden border-r border-borde bg-superficie lg:flex lg:flex-col">
        <div className="flex h-16 items-center border-b border-borde px-5">
          <Logo />
        </div>
        <div className="flex-1 p-3">
          <NavEnlaces enlaces={enlaces} />
        </div>
      </aside>

      <div className="flex min-w-0 flex-col">
        <header className="sticky top-0 z-10 border-b border-borde bg-superficie/90 backdrop-blur">
          <div className="flex h-16 items-center justify-between gap-4 px-4 sm:px-8">
            <div className="lg:hidden">
              <Logo />
            </div>
            <div className="ml-auto flex items-center gap-2">
              <BotonTema className="text-texto-suave hover:bg-marca-50" />
              <MenuUsuario nombre={usuario.nombre} rol={usuario.rol} />
            </div>
          </div>
          <div className="border-t border-borde px-2 py-1.5 lg:hidden">
            <NavEnlaces enlaces={enlaces} horizontal />
          </div>
        </header>
        <main className="flex-1 px-4 py-6 sm:px-8 sm:py-8">{children}</main>
      </div>
    </div>
  );
}

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Award, Cake, Gift, KeyRound, LayoutDashboard, PackageCheck, RefreshCw, ScrollText, ShieldCheck, TriangleAlert, UserCog, Users } from "lucide-react";
import type { EnlaceNavegacion } from "./navegacion";

const ICONOS = {
  resumen: LayoutDashboard,
  clientes: Users,
  riesgo: TriangleAlert,
  cumpleanos: Cake,
  canjes: PackageCheck,
  recompensas: Gift,
  usuarios: UserCog,
  roles: ShieldCheck,
  tokens: KeyRound,
  sincronizacion: RefreshCw,
  auditoria: ScrollText,
} satisfies Record<EnlaceNavegacion["icono"], typeof Award>;

export function NavEnlaces({ enlaces, horizontal = false }: { enlaces: Omit<EnlaceNavegacion, "permiso">[]; horizontal?: boolean }) {
  const ruta = usePathname();
  return (
    <nav aria-label="Principal" className={horizontal ? "flex gap-1 overflow-x-auto" : "flex flex-col gap-1"}>
      {enlaces.map(({ href, etiqueta, icono }) => {
        const Icono = ICONOS[icono];
        const activo = ruta === href || ruta.startsWith(`${href}/`);
        return (
          <Link
            key={href}
            href={href}
            aria-current={activo ? "page" : undefined}
            className={`flex shrink-0 items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
              activo ? "bg-marca-50 text-marca-700" : "text-texto-suave hover:bg-fondo hover:text-texto"
            }`}
          >
            <Icono className="size-[18px]" aria-hidden />
            {etiqueta}
          </Link>
        );
      })}
    </nav>
  );
}

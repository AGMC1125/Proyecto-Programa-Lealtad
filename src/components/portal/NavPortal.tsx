"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Gift, House, Ticket } from "lucide-react";

const ENLACES = [
  { href: "/portal", etiqueta: "Inicio", icono: House },
  { href: "/portal/catalogo", etiqueta: "Catálogo", icono: Gift },
  { href: "/portal/canjes", etiqueta: "Mis canjes", icono: Ticket },
];

export function NavPortal() {
  const ruta = usePathname();
  return (
    <nav aria-label="Portal" className="flex gap-1">
      {ENLACES.map(({ href, etiqueta, icono: Icono }) => {
        const activo = href === "/portal" ? ruta === href : ruta.startsWith(href);
        return (
          <Link
            key={href}
            href={href}
            aria-current={activo ? "page" : undefined}
            className={`flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
              activo ? "bg-marca-50 text-marca-700" : "text-texto-suave hover:bg-fondo hover:text-texto"
            }`}
          >
            <Icono className="size-[18px]" aria-hidden />
            <span className="hidden sm:inline">{etiqueta}</span>
          </Link>
        );
      })}
    </nav>
  );
}

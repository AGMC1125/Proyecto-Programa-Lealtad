import type { CSSProperties } from "react";
import { BarChart3, Gift, History, Medal, ShieldCheck, TrendingUp, type LucideIcon } from "lucide-react";
import { BotonTema } from "@/components/ui/BotonTema";
import { Logo } from "@/components/ui/Logo";
import { IlustracionPanel } from "./ilustraciones/IlustracionPanel";
import { IlustracionPortal } from "./ilustraciones/IlustracionPortal";

export type VarianteLogin = "panel" | "portal";

const CONTENIDO: Record<VarianteLogin, { etiqueta: string; titulo: string; beneficios: { icono: LucideIcon; texto: string }[] }> = {
  panel: {
    etiqueta: "Panel interno",
    titulo: "Todo el programa de lealtad, en un solo lugar.",
    beneficios: [
      { icono: BarChart3, texto: "Clientes, niveles y riesgo de abandono al día" },
      { icono: ShieldCheck, texto: "Permisos por rol y auditoría de cada acción" },
      { icono: History, texto: "Sincronización con la fuente y control de canjes" },
    ],
  },
  portal: {
    etiqueta: "Portal de clientes",
    titulo: "Tus compras ya valen más.",
    beneficios: [
      { icono: TrendingUp, texto: "Acumula puntos con cada compra" },
      { icono: Medal, texto: "Sube de nivel: Bronce, Plata y Oro" },
      { icono: Gift, texto: "Canjea recompensas y cupones de descuento" },
    ],
  },
};

const FONDOS: Record<VarianteLogin, string> = {
  panel: "bg-marca-900 [background-image:linear-gradient(rgb(255_255_255/0.035)_1px,transparent_1px),linear-gradient(90deg,rgb(255_255_255/0.035)_1px,transparent_1px)] [background-size:44px_44px]",
  portal: "bg-gradient-to-br from-marca-600 via-marca-700 to-marca-900",
};

export function PanelMarca({ variante }: { variante: VarianteLogin }) {
  const { etiqueta, titulo, beneficios } = CONTENIDO[variante];
  const Ilustracion = variante === "panel" ? IlustracionPanel : IlustracionPortal;
  const lado = variante === "panel" ? "lg:pr-28" : "lg:pl-28";

  return (
    <div className={`relative flex h-full flex-col overflow-hidden px-6 pb-14 pt-4 text-white sm:px-12 lg:px-14 lg:py-10 ${lado} ${FONDOS[variante]}`}>
      <div className="absolute -right-24 -top-24 size-96 rounded-full bg-oro-400/20 blur-3xl" aria-hidden />
      <div className="relative flex items-center justify-between">
        <Logo claro />
        <BotonTema className="bg-white/10 text-white hover:bg-white/20" />
      </div>

      <div className="relative flex min-h-0 flex-1 flex-col justify-center gap-3 py-2 lg:gap-6 lg:py-6">
        <div className="entrada hidden max-w-md sm:block [@media(max-height:560px)]:hidden" style={{ "--retraso": "80ms" } as CSSProperties}>
          <span className="inline-flex items-center rounded-full border border-oro-300/40 bg-oro-300/10 px-3 py-1 text-xs font-medium tracking-wide text-oro-200">{etiqueta}</span>
          <h2 className="mt-4 font-display text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-5xl">{titulo}</h2>
        </div>
        <Ilustracion className="mx-auto min-h-0 w-full max-w-md flex-1" />
        <ul className="hidden max-w-md space-y-3 lg:block [@media(max-height:720px)]:hidden">
          {beneficios.map(({ icono: Icono, texto }, indice) => (
            <li key={texto} className="entrada flex items-center gap-3 text-sm text-marca-100" style={{ "--retraso": `${240 + indice * 90}ms` } as CSSProperties}>
              <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-white/10 text-oro-300">
                <Icono className="size-4" aria-hidden />
              </span>
              {texto}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

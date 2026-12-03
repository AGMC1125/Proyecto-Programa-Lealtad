import type { ButtonHTMLAttributes } from "react";
import { Loader2 } from "lucide-react";

const VARIANTES = {
  primario: "bg-marca-600 text-white shadow-sm hover:bg-marca-700",
  secundario: "border border-borde bg-superficie text-texto hover:bg-fondo",
  peligro: "bg-peligro text-white hover:brightness-110",
  fantasma: "text-texto-suave hover:bg-marca-50 hover:text-marca-700",
  oro: "bg-oro-400 text-marca-900 shadow-sm hover:bg-oro-300",
};

const TAMANOS = { sm: "h-8 px-3 text-xs", md: "h-10 px-4 text-sm", lg: "h-11 px-5 text-sm" };

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  variante?: keyof typeof VARIANTES;
  tamano?: keyof typeof TAMANOS;
  cargando?: boolean;
}

export function Boton({ variante = "primario", tamano = "md", cargando, disabled, className = "", children, ...resto }: Props) {
  return (
    <button
      disabled={disabled || cargando}
      className={`inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-60 ${VARIANTES[variante]} ${TAMANOS[tamano]} ${className}`}
      {...resto}
    >
      {cargando && <Loader2 className="size-4 animate-spin" aria-hidden />}
      {children}
    </button>
  );
}

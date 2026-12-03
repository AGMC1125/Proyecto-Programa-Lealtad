import { Gift, Medal, TrendingUp } from "lucide-react";
import { Logo } from "@/components/ui/Logo";

const BENEFICIOS = [
  { icono: Medal, texto: "Niveles Bronce, Plata y Oro según el gasto de los últimos 12 meses" },
  { icono: TrendingUp, texto: "Puntos calculados con cada pago y bono por pedido entregado" },
  { icono: Gift, texto: "Recompensas y descuentos que el cliente canjea desde su portal" },
];

export function PanelMarca() {
  return (
    <div className="relative hidden overflow-hidden bg-marca-900 p-12 text-white lg:flex lg:flex-col lg:justify-between">
      <div className="absolute -right-24 -top-24 size-96 rounded-full bg-marca-600/40 blur-3xl" aria-hidden />
      <div className="absolute -bottom-32 -left-16 size-96 rounded-full bg-marca-500/30 blur-3xl" aria-hidden />
      <div className="relative">
        <Logo claro />
      </div>
      <div className="relative max-w-md">
        <h2 className="text-4xl font-semibold leading-tight tracking-tight">Convierte cada compra en una razón para volver.</h2>
        <ul className="mt-8 space-y-4">
          {BENEFICIOS.map(({ icono: Icono, texto }) => (
            <li key={texto} className="flex items-start gap-3 text-sm text-marca-100">
              <span className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-lg bg-white/10">
                <Icono className="size-4" aria-hidden />
              </span>
              {texto}
            </li>
          ))}
        </ul>
      </div>
      <p className="relative text-xs text-marca-200">Panel interno y portal de clientes</p>
    </div>
  );
}

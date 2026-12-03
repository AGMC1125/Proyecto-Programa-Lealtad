import type { ReactNode } from "react";

const TONOS = {
  neutro: "bg-slate-100 text-slate-700",
  marca: "bg-marca-50 text-marca-700",
  exito: "bg-green-50 text-exito",
  aviso: "bg-amber-50 text-aviso",
  peligro: "bg-red-50 text-peligro",
};

export function Insignia({ tono = "neutro", children }: { tono?: keyof typeof TONOS; children: ReactNode }) {
  return <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${TONOS[tono]}`}>{children}</span>;
}

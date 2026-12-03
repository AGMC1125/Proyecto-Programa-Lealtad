import type { ReactNode } from "react";

const TONOS = {
  neutro: "bg-neutro-fondo text-texto-suave",
  marca: "bg-marca-50 text-marca-700",
  exito: "bg-exito-fondo text-exito",
  aviso: "bg-aviso-fondo text-aviso",
  peligro: "bg-peligro-fondo text-peligro",
};

export function Insignia({ tono = "neutro", children }: { tono?: keyof typeof TONOS; children: ReactNode }) {
  return <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${TONOS[tono]}`}>{children}</span>;
}

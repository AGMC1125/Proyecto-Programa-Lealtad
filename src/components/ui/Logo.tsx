import { Award } from "lucide-react";

export function Logo({ claro = false }: { claro?: boolean }) {
  return (
    <div className="flex items-center gap-2.5">
      <span className={`flex size-9 items-center justify-center rounded-xl ${claro ? "bg-white/15 text-white" : "bg-marca-600 text-white"}`}>
        <Award className="size-5" aria-hidden />
      </span>
      <span className={`text-base font-semibold tracking-tight ${claro ? "text-white" : "text-texto"}`}>Programa de lealtad</span>
    </div>
  );
}

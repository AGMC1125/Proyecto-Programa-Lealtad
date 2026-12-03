import { Award } from "lucide-react";

export function Logo({ claro = false }: { claro?: boolean }) {
  return (
    <div className="flex items-center gap-2.5">
      <span className={`flex size-9 items-center justify-center rounded-xl ${claro ? "bg-white/10 text-oro-300 ring-1 ring-white/15" : "bg-marca-700 text-oro-300"}`}>
        <Award className="size-5" aria-hidden />
      </span>
      <span className={`font-display text-lg font-semibold tracking-tight ${claro ? "text-white" : "text-texto"}`}>Programa de lealtad</span>
    </div>
  );
}

import { Suspense, type ReactNode } from "react";
import { MarcoPanel } from "@/components/panel/MarcoPanel";

export default function LayoutPanel({ children }: { children: ReactNode }) {
  return (
    <Suspense fallback={<div className="grid min-h-screen place-items-center text-sm text-texto-suave">Cargando…</div>}>
      <MarcoPanel>{children}</MarcoPanel>
    </Suspense>
  );
}

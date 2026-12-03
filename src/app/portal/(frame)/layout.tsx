import { Suspense, type ReactNode } from "react";
import { MarcoPortal } from "@/components/portal/MarcoPortal";

export default function LayoutPortal({ children }: { children: ReactNode }) {
  return (
    <Suspense fallback={<div className="grid min-h-screen place-items-center text-sm text-texto-suave">Cargando…</div>}>
      <MarcoPortal>{children}</MarcoPortal>
    </Suspense>
  );
}

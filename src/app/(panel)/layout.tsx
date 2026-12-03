import { Suspense, type ReactNode } from "react";
import { EsqueletoMarco } from "@/components/panel/EsqueletoMarco";
import { MarcoPanel } from "@/components/panel/MarcoPanel";

export default function LayoutPanel({ children }: { children: ReactNode }) {
  return (
    <Suspense fallback={<EsqueletoMarco />}>
      <MarcoPanel>{children}</MarcoPanel>
    </Suspense>
  );
}

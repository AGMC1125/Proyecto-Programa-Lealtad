import { Suspense, type ReactNode } from "react";
import { EsqueletoMarcoPortal } from "@/components/portal/EsqueletoMarcoPortal";
import { MarcoPortal } from "@/components/portal/MarcoPortal";

export default function LayoutPortal({ children }: { children: ReactNode }) {
  return (
    <Suspense fallback={<EsqueletoMarcoPortal />}>
      <MarcoPortal>{children}</MarcoPortal>
    </Suspense>
  );
}

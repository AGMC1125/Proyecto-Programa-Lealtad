import type { ReactNode } from "react";

// A diferencia del layout, la plantilla se vuelve a montar en cada navegación, así cada vista entra con una transición suave.
export default function Plantilla({ children }: { children: ReactNode }) {
  return <div className="entrada">{children}</div>;
}

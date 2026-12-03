"use client";

import { Moon, Sun } from "lucide-react";

// Los dos iconos se alternan con CSS (dark:), así no depende del estado de React ni causa diferencias al hidratar.
export function BotonTema({ className = "" }: { className?: string }) {
  function alternar() {
    const oscuro = document.documentElement.classList.toggle("dark");
    try {
      localStorage.setItem("tema", oscuro ? "oscuro" : "claro");
    } catch {}
  }

  return (
    <button
      type="button"
      onClick={alternar}
      aria-label="Cambiar entre modo claro y oscuro"
      className={`inline-flex size-9 items-center justify-center rounded-full transition-colors ${className}`}
    >
      <Moon className="size-4 dark:hidden" aria-hidden />
      <Sun className="hidden size-4 dark:block" aria-hidden />
    </button>
  );
}

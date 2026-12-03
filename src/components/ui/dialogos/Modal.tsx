"use client";

import { useEffect, useRef, type KeyboardEvent, type ReactNode } from "react";

interface Props {
  idTitulo: string;
  idMensaje: string;
  alCerrar: () => void;
  children: ReactNode;
}

// Base de todos los modales: fondo atenuado, foco atrapado en el panel y cierre con Escape.
export function Modal({ idTitulo, idMensaje, alCerrar, children }: Props) {
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const anterior = document.activeElement as HTMLElement | null;
    const desborde = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    panel.current?.querySelector<HTMLElement>("[data-autofoco]")?.focus();
    return () => {
      document.body.style.overflow = desborde;
      anterior?.focus();
    };
  }, []);

  function alTeclear(evento: KeyboardEvent) {
    if (evento.key === "Escape") return alCerrar();
    if (evento.key !== "Tab") return;
    const botones = Array.from(panel.current?.querySelectorAll<HTMLElement>("button:not([disabled])") ?? []);
    if (botones.length === 0) return;
    evento.preventDefault();
    const actual = botones.indexOf(document.activeElement as HTMLElement);
    botones[(actual + (evento.shiftKey ? -1 : 1) + botones.length) % botones.length].focus();
  }

  return (
    <div className="modal-fondo fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-6" onKeyDown={alTeclear}>
      <div ref={panel} role="alertdialog" aria-modal="true" aria-labelledby={idTitulo} aria-describedby={idMensaje} className="modal-panel">
        {children}
      </div>
    </div>
  );
}

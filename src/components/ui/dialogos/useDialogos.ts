"use client";

import { createContext, useContext } from "react";

export type TipoAviso = "exito" | "error" | "info";

export interface OpcionesConfirmacion {
  titulo: string;
  mensaje?: string;
  textoConfirmar?: string;
  textoCancelar?: string;
  // Pinta la acción de confirmar en rojo cuando la acción no se puede deshacer.
  destructiva?: boolean;
}

export interface OpcionesAviso {
  titulo: string;
  mensaje?: string;
  tipo?: TipoAviso;
  // Segundos que permanece visible antes de cerrarse solo; por defecto depende del tipo.
  segundos?: number;
}

export interface Dialogos {
  confirmar: (opciones: OpcionesConfirmacion) => Promise<boolean>;
  avisar: (opciones: OpcionesAviso) => void;
}

export const ContextoDialogos = createContext<Dialogos | null>(null);

export function useDialogos(): Dialogos {
  const dialogos = useContext(ContextoDialogos);
  if (!dialogos) throw new Error("useDialogos debe usarse dentro de DialogosProvider");
  return dialogos;
}

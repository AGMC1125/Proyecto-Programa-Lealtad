"use client";

import { useCallback, useMemo, useRef, useState, type ReactNode } from "react";
import { ModalAviso } from "./ModalAviso";
import { ModalConfirmacion } from "./ModalConfirmacion";
import { ContextoDialogos, type Dialogos, type OpcionesAviso, type OpcionesConfirmacion } from "./useDialogos";

interface Confirmacion {
  opciones: OpcionesConfirmacion;
  resolver: (confirmado: boolean) => void;
}

// Se monta una sola vez en el layout raíz: cualquier componente abre modales con useDialogos().
export function DialogosProvider({ children }: { children: ReactNode }) {
  const [confirmacion, setConfirmacion] = useState<Confirmacion | null>(null);
  const [aviso, setAviso] = useState<{ id: number; opciones: OpcionesAviso } | null>(null);
  const contador = useRef(0);

  const confirmar = useCallback(
    (opciones: OpcionesConfirmacion) => new Promise<boolean>((resolver) => setConfirmacion({ opciones, resolver })),
    [],
  );

  const avisar = useCallback((opciones: OpcionesAviso) => {
    contador.current += 1;
    setAviso({ id: contador.current, opciones });
  }, []);

  const valor = useMemo<Dialogos>(() => ({ confirmar, avisar }), [confirmar, avisar]);

  function responder(confirmado: boolean) {
    confirmacion?.resolver(confirmado);
    setConfirmacion(null);
  }

  return (
    <ContextoDialogos.Provider value={valor}>
      {children}
      {aviso && <ModalAviso key={aviso.id} opciones={aviso.opciones} alCerrar={() => setAviso(null)} />}
      {confirmacion && <ModalConfirmacion opciones={confirmacion.opciones} alResponder={responder} />}
    </ContextoDialogos.Provider>
  );
}

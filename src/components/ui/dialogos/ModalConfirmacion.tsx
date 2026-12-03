"use client";

import { AlertaIos } from "./AlertaIos";
import { Modal } from "./Modal";
import type { OpcionesConfirmacion } from "./useDialogos";

interface Props {
  opciones: OpcionesConfirmacion;
  alResponder: (confirmado: boolean) => void;
}

export function ModalConfirmacion({ opciones, alResponder }: Props) {
  const { titulo, mensaje, textoConfirmar = "Confirmar", textoCancelar = "Cancelar", destructiva } = opciones;

  return (
    <Modal idTitulo="dialogo-titulo" idMensaje="dialogo-mensaje" alCerrar={() => alResponder(false)}>
      <AlertaIos
        idTitulo="dialogo-titulo"
        idMensaje="dialogo-mensaje"
        titulo={titulo}
        mensaje={mensaje}
        acciones={[
          // Si la acción no se puede deshacer, Enter no debe confirmarla por accidente.
          { texto: textoCancelar, alPulsar: () => alResponder(false), autofoco: destructiva },
          { texto: textoConfirmar, alPulsar: () => alResponder(true), estilo: destructiva ? "destructiva" : "predeterminada" },
        ]}
      />
    </Modal>
  );
}

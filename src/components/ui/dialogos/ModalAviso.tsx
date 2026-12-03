"use client";

import { useEffect, useRef } from "react";
import { CircleAlert, CircleCheck, Info } from "lucide-react";
import { AlertaIos } from "./AlertaIos";
import { Modal } from "./Modal";
import type { OpcionesAviso, TipoAviso } from "./useDialogos";

// Los errores se quedan más tiempo porque el usuario necesita leer qué hacer.
const SEGUNDOS: Record<TipoAviso, number> = { exito: 3, info: 4, error: 8 };

const ICONOS = {
  exito: <CircleCheck className="size-8 text-green-600" aria-hidden />,
  error: <CircleAlert className="size-8 text-ios-rojo" aria-hidden />,
  info: <Info className="size-8 text-ios-azul" aria-hidden />,
};

export function ModalAviso({ opciones, alCerrar }: { opciones: OpcionesAviso; alCerrar: () => void }) {
  const { titulo, mensaje, tipo = "info" } = opciones;
  const segundos = opciones.segundos ?? SEGUNDOS[tipo];
  const cerrar = useRef(alCerrar);

  useEffect(() => {
    cerrar.current = alCerrar;
  });

  useEffect(() => {
    const temporizador = setTimeout(() => cerrar.current(), segundos * 1000);
    return () => clearTimeout(temporizador);
  }, [segundos]);

  return (
    <Modal idTitulo="aviso-titulo" idMensaje="aviso-mensaje" alCerrar={alCerrar}>
      <AlertaIos
        idTitulo="aviso-titulo"
        idMensaje="aviso-mensaje"
        titulo={titulo}
        mensaje={mensaje}
        icono={ICONOS[tipo]}
        segundosCierre={segundos}
        acciones={[{ texto: "Aceptar", alPulsar: alCerrar, estilo: "predeterminada" }]}
      />
    </Modal>
  );
}

import type { ReactNode } from "react";

export interface AccionAlerta {
  texto: string;
  alPulsar: () => void;
  estilo?: "normal" | "predeterminada" | "destructiva";
  // Recibe el foco al abrir; por defecto la acción predeterminada.
  autofoco?: boolean;
}

interface Props {
  idTitulo: string;
  idMensaje: string;
  titulo: string;
  mensaje?: string;
  icono?: ReactNode;
  acciones: AccionAlerta[];
  // Segundos de la barra de cuenta regresiva de los avisos que se cierran solos.
  segundosCierre?: number;
}

const ESTILOS = {
  normal: "text-ios-azul",
  predeterminada: "font-semibold text-ios-azul",
  destructiva: "font-semibold text-ios-rojo",
};

// Alerta con el aspecto de iOS: título, mensaje y acciones separadas por líneas finas.
export function AlertaIos({ idTitulo, idMensaje, titulo, mensaje, icono, acciones, segundosCierre }: Props) {
  const enFila = acciones.length === 2;

  return (
    <div className="w-[17.5rem] overflow-hidden rounded-[14px] bg-white/85 text-center shadow-2xl backdrop-blur-2xl backdrop-saturate-150">
      <div className="px-4 pb-4 pt-5">
        {icono && <div className="mb-2 flex justify-center">{icono}</div>}
        <h2 id={idTitulo} className="text-[17px] font-semibold leading-snug text-black">
          {titulo}
        </h2>
        <p id={idMensaje} className={`mt-1 whitespace-pre-line text-[13px] leading-snug text-black ${mensaje ? "" : "hidden"}`}>
          {mensaje}
        </p>
      </div>
      {segundosCierre && (
        <div className="h-0.5 bg-black/10">
          <div className="h-full origin-left bg-ios-azul" style={{ animation: `modal-cuenta ${segundosCierre}s linear forwards` }} />
        </div>
      )}
      <div className={`grid border-t border-black/15 ${enFila ? "grid-cols-2" : "grid-cols-1"}`}>
        {acciones.map((accion, indice) => (
          <button
            key={accion.texto}
            type="button"
            onClick={accion.alPulsar}
            data-autofoco={(accion.autofoco ?? accion.estilo === "predeterminada") || undefined}
            className={`h-11 text-[17px] outline-none transition-colors active:bg-black/10 focus-visible:bg-black/5 ${ESTILOS[accion.estilo ?? "normal"]} ${
              indice > 0 ? (enFila ? "border-l border-black/15" : "border-t border-black/15") : ""
            }`}
          >
            {accion.texto}
          </button>
        ))}
      </div>
    </div>
  );
}

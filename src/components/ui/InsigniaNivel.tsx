const ESTILOS: Record<string, { fondo: string; punto: string }> = {
  Bronce: { fondo: "bg-orange-50 text-orange-800", punto: "bg-orange-500" },
  Plata: { fondo: "bg-slate-100 text-slate-700", punto: "bg-slate-400" },
  Oro: { fondo: "bg-amber-50 text-amber-800", punto: "bg-amber-500" },
};

export function InsigniaNivel({ nivel }: { nivel: string }) {
  const estilo = ESTILOS[nivel] ?? ESTILOS.Bronce;
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium ${estilo.fondo}`}>
      <span className={`size-1.5 rounded-full ${estilo.punto}`} aria-hidden />
      {nivel}
    </span>
  );
}

export const COLORES_NIVEL: Record<string, string> = { Bronce: "bg-orange-400", Plata: "bg-slate-400", Oro: "bg-amber-400" };

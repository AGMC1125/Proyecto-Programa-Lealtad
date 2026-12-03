const ESTILOS: Record<string, { fondo: string; punto: string }> = {
  Bronce: { fondo: "bg-nivel-bronce-fondo text-nivel-bronce", punto: "bg-nivel-bronce" },
  Plata: { fondo: "bg-nivel-plata-fondo text-nivel-plata", punto: "bg-nivel-plata" },
  Oro: { fondo: "bg-nivel-oro-fondo text-nivel-oro", punto: "bg-nivel-oro" },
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

export const COLORES_NIVEL: Record<string, string> = { Bronce: "bg-nivel-bronce", Plata: "bg-nivel-plata", Oro: "bg-nivel-oro" };

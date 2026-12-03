import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface Props {
  pagina: number;
  paginas: number;
  total: number;
  ruta: string;
  busqueda: string;
}

export function Paginacion({ pagina, paginas, total, ruta, busqueda }: Props) {
  const enlace = (destino: number) => `${ruta}?${new URLSearchParams({ ...(busqueda && { q: busqueda }), pagina: String(destino) })}`;
  const clase = "flex size-9 items-center justify-center rounded-lg border border-borde bg-superficie text-texto hover:bg-fondo";
  return (
    <div className="flex items-center justify-between gap-4 border-t border-borde px-5 py-3 text-sm text-texto-suave">
      <p>
        Página {pagina} de {paginas} · {total.toLocaleString("es-MX")} resultados
      </p>
      <div className="flex gap-2">
        {pagina > 1 && (
          <Link href={enlace(pagina - 1)} className={clase} aria-label="Página anterior">
            <ChevronLeft className="size-4" aria-hidden />
          </Link>
        )}
        {pagina < paginas && (
          <Link href={enlace(pagina + 1)} className={clase} aria-label="Página siguiente">
            <ChevronRight className="size-4" aria-hidden />
          </Link>
        )}
      </div>
    </div>
  );
}

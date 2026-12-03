import { COLORES_NIVEL, InsigniaNivel } from "@/components/ui/InsigniaNivel";
import { EncabezadoTarjeta, Tarjeta } from "@/components/ui/Tarjeta";
import { formatoNumero } from "@/lib/formato";

export function DistribucionNiveles({ niveles }: { niveles: { nivel: string; total: number }[] }) {
  const total = niveles.reduce((suma, fila) => suma + fila.total, 0) || 1;

  return (
    <Tarjeta>
      <EncabezadoTarjeta titulo="Clientes por nivel" descripcion="Según el gasto de los últimos 12 meses" />
      <div className="p-5">
        <div className="flex h-3 overflow-hidden rounded-full bg-fondo" role="img" aria-label="Distribución de clientes por nivel">
          {niveles.map(({ nivel, total: cantidad }) => (
            <div key={nivel} className={COLORES_NIVEL[nivel]} style={{ width: `${(cantidad / total) * 100}%` }} />
          ))}
        </div>
        <ul className="mt-5 space-y-3">
          {niveles.map(({ nivel, total: cantidad }) => (
            <li key={nivel} className="flex items-center justify-between text-sm">
              <InsigniaNivel nivel={nivel} />
              <span className="text-texto-suave">
                <strong className="font-semibold text-texto">{formatoNumero(cantidad)}</strong> · {Math.round((cantidad / total) * 100)}%
              </span>
            </li>
          ))}
        </ul>
      </div>
    </Tarjeta>
  );
}

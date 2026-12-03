import Link from "next/link";

const OPCIONES = [
  { valor: "", texto: "Todos" },
  { valor: "pendiente", texto: "Pendientes" },
  { valor: "entregado", texto: "Entregados" },
  { valor: "cancelado", texto: "Cancelados" },
];

export function FiltroEstadoCanjes({ actual }: { actual: string }) {
  return (
    <nav aria-label="Filtrar por estado" className="flex gap-2 border-b border-borde px-5 py-3">
      {OPCIONES.map(({ valor, texto }) => (
        <Link
          key={texto}
          href={valor ? `/canjes?estado=${valor}` : "/canjes"}
          aria-current={actual === valor ? "page" : undefined}
          className={`rounded-lg px-3 py-1.5 text-sm font-medium ${
            actual === valor ? "bg-marca-50 text-marca-700" : "text-texto-suave hover:bg-fondo"
          }`}
        >
          {texto}
        </Link>
      ))}
    </nav>
  );
}

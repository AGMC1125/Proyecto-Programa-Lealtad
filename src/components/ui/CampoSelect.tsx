import type { SelectHTMLAttributes } from "react";

interface Props extends SelectHTMLAttributes<HTMLSelectElement> {
  name: string;
  etiqueta: string;
  opciones: { valor: string; texto: string }[];
}

export function CampoSelect({ name, etiqueta, opciones, className = "", ...resto }: Props) {
  return (
    <div>
      <label htmlFor={name} className="mb-1.5 block text-sm font-medium text-texto">
        {etiqueta}
      </label>
      <select
        id={name}
        name={name}
        className={`h-11 w-full rounded-lg border border-borde bg-superficie px-3 text-sm text-texto focus:border-marca-500 focus:outline-none focus:ring-2 focus:ring-marca-200 ${className}`}
        {...resto}
      >
        {opciones.map(({ valor, texto }) => (
          <option key={valor} value={valor}>
            {texto}
          </option>
        ))}
      </select>
    </div>
  );
}

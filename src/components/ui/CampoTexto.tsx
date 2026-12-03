import type { InputHTMLAttributes, ReactNode } from "react";

interface Props extends InputHTMLAttributes<HTMLInputElement> {
  name: string;
  etiqueta: string;
  error?: string;
  derecha?: ReactNode;
  icono?: ReactNode;
}

export function CampoTexto({ name, etiqueta, error, derecha, icono, className = "", ...resto }: Props) {
  return (
    <div>
      <label htmlFor={name} className="mb-1.5 block text-sm font-medium text-texto">
        {etiqueta}
      </label>
      <div className="relative">
        {icono && <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-texto-suave">{icono}</span>}
        <input
          id={name}
          name={name}
          aria-invalid={Boolean(error)}
          className={`h-11 w-full rounded-lg border bg-superficie px-3 text-sm text-texto placeholder:text-texto-suave/60 focus:border-marca-500 focus:outline-none focus:ring-2 focus:ring-marca-200 ${error ? "border-peligro" : "border-borde"} ${icono ? "pl-10" : ""} ${derecha ? "pr-11" : ""} ${className}`}
          {...resto}
        />
        {derecha && <div className="absolute inset-y-0 right-0 flex items-center pr-2">{derecha}</div>}
      </div>
      {error && <p className="mt-1 text-xs text-peligro">{error}</p>}
    </div>
  );
}

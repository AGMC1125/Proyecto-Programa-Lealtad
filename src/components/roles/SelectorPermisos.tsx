import { ETIQUETAS_PERMISOS, PERMISOS } from "@/lib/permisos";

interface Props {
  seleccionados: string[];
  alCambiar: (permisos: string[]) => void;
}

export function SelectorPermisos({ seleccionados, alCambiar }: Props) {
  const alternar = (permiso: string) =>
    alCambiar(seleccionados.includes(permiso) ? seleccionados.filter((p) => p !== permiso) : [...seleccionados, permiso]);

  return (
    <fieldset>
      <legend className="mb-2 text-sm font-medium text-texto">Permisos</legend>
      <div className="grid gap-2 sm:grid-cols-2">
        {PERMISOS.map((permiso) => (
          <label key={permiso} className="flex items-start gap-2 text-sm text-texto">
            <input
              type="checkbox"
              checked={seleccionados.includes(permiso)}
              onChange={() => alternar(permiso)}
              className="mt-0.5 size-4 rounded border-borde accent-marca-600"
            />
            {ETIQUETAS_PERMISOS[permiso]}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

import type { Permiso } from "@/lib/permisos";

export interface EnlaceNavegacion {
  href: string;
  etiqueta: string;
  icono: "resumen" | "clientes" | "riesgo" | "cumpleanos" | "canjes" | "recompensas" | "usuarios" | "roles" | "tokens" | "sincronizacion";
  permiso: Permiso;
}

// Solo se muestran los enlaces cuyo permiso tiene el usuario; el servidor vuelve a validarlo en cada página.
export const ENLACES: EnlaceNavegacion[] = [
  { href: "/resumen", etiqueta: "Resumen", icono: "resumen", permiso: "ver_resumen" },
];

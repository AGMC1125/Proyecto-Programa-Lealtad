import type { Permiso } from "@/lib/permisos";

export interface EnlaceNavegacion {
  href: string;
  etiqueta: string;
  icono: "resumen" | "clientes" | "riesgo" | "cumpleanos" | "canjes" | "recompensas" | "usuarios" | "roles" | "tokens" | "sincronizacion" | "auditoria";
  permiso: Permiso;
}

// Solo se muestran los enlaces cuyo permiso tiene el usuario; el servidor vuelve a validarlo en cada página.
export const ENLACES: EnlaceNavegacion[] = [
  { href: "/resumen", etiqueta: "Resumen", icono: "resumen", permiso: "ver_resumen" },
  { href: "/clientes", etiqueta: "Clientes", icono: "clientes", permiso: "buscar_cliente" },
  { href: "/riesgo", etiqueta: "En riesgo", icono: "riesgo", permiso: "ver_riesgo_cumpleanos" },
  { href: "/cumpleanos", etiqueta: "Cumpleaños", icono: "cumpleanos", permiso: "ver_riesgo_cumpleanos" },
  { href: "/canjes", etiqueta: "Canjes", icono: "canjes", permiso: "gestionar_canjes" },
  { href: "/recompensas", etiqueta: "Recompensas", icono: "recompensas", permiso: "gestionar_recompensas" },
  { href: "/usuarios", etiqueta: "Usuarios", icono: "usuarios", permiso: "gestionar_usuarios" },
  { href: "/roles", etiqueta: "Roles", icono: "roles", permiso: "gestionar_roles" },
  { href: "/tokens", etiqueta: "Tokens de API", icono: "tokens", permiso: "gestionar_tokens" },
  { href: "/sincronizacion", etiqueta: "Sincronización", icono: "sincronizacion", permiso: "ejecutar_sincronizacion" },
  { href: "/auditoria", etiqueta: "Auditoría", icono: "auditoria", permiso: "gestionar_usuarios" },
];

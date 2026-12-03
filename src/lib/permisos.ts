export const PERMISOS = [
  "ver_resumen",
  "buscar_cliente",
  "ver_montos",
  "ver_riesgo_cumpleanos",
  "exportar_reportes",
  "gestionar_recompensas",
  "gestionar_canjes",
  "gestionar_acceso_portal",
  "ejecutar_sincronizacion",
  "gestionar_usuarios",
  "gestionar_roles",
  "gestionar_tokens",
] as const;

export type Permiso = (typeof PERMISOS)[number];

export const ETIQUETAS_PERMISOS: Record<Permiso, string> = {
  ver_resumen: "Ver resumen del panel",
  buscar_cliente: "Buscar cliente y ver puntos, nivel e historial",
  ver_montos: "Ver montos (gasto en MXN, pedidos y pagos)",
  ver_riesgo_cumpleanos: "Ver listas de riesgo y cumpleaños",
  exportar_reportes: "Exportar reportes (CSV)",
  gestionar_recompensas: "Gestionar catálogo de recompensas",
  gestionar_canjes: "Gestionar canjes (entregar, aplicar cupón, cancelar)",
  gestionar_acceso_portal: "Generar o restablecer acceso al portal de un cliente",
  ejecutar_sincronizacion: "Ejecutar sincronización",
  gestionar_usuarios: "Gestionar usuarios",
  gestionar_roles: "Gestionar roles y permisos",
  gestionar_tokens: "Gestionar tokens de API",
};

export function esPermiso(valor: string): valor is Permiso {
  return (PERMISOS as readonly string[]).includes(valor);
}

import type { Tono } from "@/components/ui/estadosCanje";

export const ACCIONES: Record<string, { texto: string; tono: Tono }> = {
  inicio_sesion: { texto: "Inicio de sesión", tono: "neutro" },
  inicio_sesion_fallido: { texto: "Intento de sesión fallido", tono: "peligro" },
  inicio_sesion_portal: { texto: "Inicio de sesión en el portal", tono: "neutro" },
  inicio_sesion_portal_fallido: { texto: "Intento fallido en el portal", tono: "peligro" },
  password_portal_cambiada: { texto: "Contraseña del portal cambiada", tono: "marca" },
  acceso_portal_generado: { texto: "Acceso al portal generado", tono: "marca" },
  sincronizacion_manual: { texto: "Sincronización manual", tono: "marca" },
  sincronizacion_programada: { texto: "Sincronización programada", tono: "marca" },
  usuario_creado: { texto: "Usuario creado", tono: "exito" },
  usuario_modificado: { texto: "Usuario modificado", tono: "aviso" },
  rol_creado: { texto: "Rol creado", tono: "exito" },
  rol_modificado: { texto: "Rol modificado", tono: "aviso" },
  rol_eliminado: { texto: "Rol eliminado", tono: "peligro" },
  token_creado: { texto: "Token creado", tono: "exito" },
  token_revocado: { texto: "Token revocado", tono: "peligro" },
  recompensa_creada: { texto: "Recompensa creada", tono: "exito" },
  recompensa_modificada: { texto: "Recompensa modificada", tono: "aviso" },
  recompensa_importada: { texto: "Recompensa importada", tono: "exito" },
  canje_registrado: { texto: "Canje registrado", tono: "exito" },
  canje_entregado: { texto: "Canje entregado", tono: "exito" },
  canje_cancelado: { texto: "Canje cancelado", tono: "peligro" },
  cupon_aplicado: { texto: "Cupón aplicado", tono: "exito" },
};

// Los actores son un correo del equipo, "cliente:<id>" o "sistema" (el cron).
export function nombreDeActor(actor: string): string {
  if (actor === "sistema") return "Sistema (cron)";
  if (actor.startsWith("cliente:")) return `Cliente ${actor.slice("cliente:".length)}`;
  return actor;
}

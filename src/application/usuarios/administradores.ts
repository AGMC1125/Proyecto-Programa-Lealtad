import type { Ejecutor } from "@/infrastructure/db/conexion";
import { contarAdministradoresActivos } from "@/infrastructure/db/repositorios/usuarios";
import { conflicto } from "@/lib/errores";

// Se llama dentro de la transacción, después del cambio: si no quedó administrador, el error la revierte.
export async function verificarQuedaAdministrador(sql: Ejecutor): Promise<void> {
  if ((await contarAdministradoresActivos(sql)) === 0) {
    throw conflicto("Con este cambio no quedaría ningún administrador activo. Debe existir al menos uno con permisos para gestionar usuarios y roles");
  }
}

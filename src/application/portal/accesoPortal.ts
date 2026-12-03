import { obtenerSql } from "@/infrastructure/db/conexion";
import { registrarAuditoria } from "@/infrastructure/db/repositorios/auditoria";
import { buscarCuentaPorClienteId, guardarAccesoTemporal } from "@/infrastructure/db/repositorios/cuentasPortal";
import { borrarSesionesDeCliente } from "@/infrastructure/db/repositorios/sesionesCliente";
import { noEncontrado } from "@/lib/errores";
import { cifrarPassword, crearPasswordTemporal } from "@/lib/seguridad";

// Sirve para generar y para restablecer: la contraseña temporal se devuelve una sola vez y solo se guarda su hash.
export async function generarAccesoPortal(clienteId: number, actor: string): Promise<{ passwordTemporal: string; correo: string }> {
  const sql = obtenerSql();
  const cuenta = await buscarCuentaPorClienteId(sql, clienteId);
  if (!cuenta) throw noEncontrado("Cliente no encontrado");

  const passwordTemporal = crearPasswordTemporal();
  const hash = await cifrarPassword(passwordTemporal);
  await sql.begin(async (tx) => {
    await guardarAccesoTemporal(tx, clienteId, hash);
    await borrarSesionesDeCliente(tx, clienteId);
    await registrarAuditoria(tx, actor, "acceso_portal_generado", `cliente ${clienteId}`);
  });
  return { passwordTemporal, correo: cuenta.correo };
}

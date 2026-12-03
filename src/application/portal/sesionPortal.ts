import { obtenerSql } from "@/infrastructure/db/conexion";
import { registrarAuditoria } from "@/infrastructure/db/repositorios/auditoria";
import {
  buscarCuentaPorClienteId,
  buscarCuentaPorCorreo,
  guardarPasswordDefinitiva,
  limpiarFallosDeLoginCliente,
  registrarFalloDeLoginCliente,
} from "@/infrastructure/db/repositorios/cuentasPortal";
import { borrarSesion } from "@/infrastructure/db/repositorios/sesiones";
import { borrarSesionesDeCliente, crearSesionDeCliente } from "@/infrastructure/db/repositorios/sesionesCliente";
import { motivoPasswordInvalida } from "@/domain/password";
import { mensajeDeBloqueo } from "@/lib/bloqueo";
import { demasiadosIntentos, ErrorHttp, solicitudInvalida } from "@/lib/errores";
import { cifrarPassword, crearToken, hashToken, verificarPassword } from "@/lib/seguridad";
import { borrarCookieDeCliente, leerTokenDeCliente } from "@/lib/sesionCliente";

const DURACION_SESION_MS = 8 * 60 * 60 * 1000;
const ERROR_CREDENCIALES = "Correo o contraseña incorrectos. Si es tu primer ingreso, usa la contraseña temporal que te entregó el equipo de atención.";

// Hash de relleno: si la cuenta no existe se compara igual, para que el tiempo de respuesta no delate si existe.
let hashDeRelleno: Promise<string> | undefined;
const obtenerHashDeRelleno = () => (hashDeRelleno ??= cifrarPassword(crearToken()));

export async function iniciarSesionCliente(correo: string, password: string) {
  const sql = obtenerSql();
  const cuenta = await buscarCuentaPorCorreo(sql, correo);

  if (cuenta?.bloqueado_hasta && cuenta.bloqueado_hasta > new Date()) {
    throw demasiadosIntentos(mensajeDeBloqueo(cuenta.bloqueado_hasta));
  }

  const correcta = await verificarPassword(password, cuenta?.password_hash ?? (await obtenerHashDeRelleno()));
  // Sin acceso generado responde igual que una contraseña incorrecta, para no revelar qué correos son clientes.
  if (!cuenta || cuenta.estado === "sin_acceso" || !correcta) {
    if (cuenta) {
      await registrarFalloDeLoginCliente(sql, cuenta.cliente_id);
      await registrarAuditoria(sql, `cliente:${cuenta.cliente_id}`, "inicio_sesion_portal_fallido");
    }
    throw new ErrorHttp(401, ERROR_CREDENCIALES);
  }

  await limpiarFallosDeLoginCliente(sql, cuenta.cliente_id);
  const token = crearToken();
  const expiraEn = new Date(Date.now() + DURACION_SESION_MS);
  await crearSesionDeCliente(sql, hashToken(token), cuenta.cliente_id, expiraEn);
  await registrarAuditoria(sql, `cliente:${cuenta.cliente_id}`, "inicio_sesion_portal");
  return { token, expiraEn, debeCambiarPassword: cuenta.estado === "pendiente_cambio" };
}

export async function cambiarPasswordCliente(clienteId: number, actual: string, nueva: string) {
  const sql = obtenerSql();
  const cuenta = await buscarCuentaPorClienteId(sql, clienteId);
  if (!cuenta?.password_hash || !(await verificarPassword(actual, cuenta.password_hash))) {
    throw new ErrorHttp(401, "La contraseña actual es incorrecta");
  }
  const motivo = motivoPasswordInvalida(nueva, actual);
  if (motivo) throw solicitudInvalida(motivo);

  const hash = await cifrarPassword(nueva);
  const token = crearToken();
  const expiraEn = new Date(Date.now() + DURACION_SESION_MS);
  await sql.begin(async (tx) => {
    await guardarPasswordDefinitiva(tx, clienteId, hash);
    // Se cierran todas las sesiones anteriores y se abre una nueva para que el cliente siga dentro.
    await borrarSesionesDeCliente(tx, clienteId);
    await crearSesionDeCliente(tx, hashToken(token), clienteId, expiraEn);
    await registrarAuditoria(tx, `cliente:${clienteId}`, "password_portal_cambiada");
  });
  return { token, expiraEn };
}

export async function cerrarSesionCliente(): Promise<void> {
  const token = await leerTokenDeCliente();
  if (token) await borrarSesion(obtenerSql(), hashToken(token));
  await borrarCookieDeCliente();
}

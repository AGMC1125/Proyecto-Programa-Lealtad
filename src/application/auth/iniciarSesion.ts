import { obtenerSql } from "@/infrastructure/db/conexion";
import { registrarAuditoria } from "@/infrastructure/db/repositorios/auditoria";
import { crearSesionDeUsuario } from "@/infrastructure/db/repositorios/sesiones";
import {
  buscarUsuarioPorCorreo,
  limpiarFallosDeLogin,
  registrarFalloDeLogin,
} from "@/infrastructure/db/repositorios/usuarios";
import { mensajeDeBloqueo } from "@/lib/bloqueo";
import { demasiadosIntentos, ErrorHttp } from "@/lib/errores";
import { cifrarPassword, crearToken, hashToken, verificarPassword } from "@/lib/seguridad";

const DURACION_SESION_MS = 8 * 60 * 60 * 1000;

// Hash de relleno: si el correo no existe se compara igual, para que el tiempo de respuesta no delate si existe.
let hashDeRelleno: Promise<string> | undefined;
const obtenerHashDeRelleno = () => (hashDeRelleno ??= cifrarPassword(crearToken()));

export async function iniciarSesion(correo: string, password: string): Promise<{ token: string; expiraEn: Date }> {
  const sql = obtenerSql();
  const usuario = await buscarUsuarioPorCorreo(sql, correo);

  if (usuario?.bloqueado_hasta && usuario.bloqueado_hasta > new Date()) {
    throw demasiadosIntentos(mensajeDeBloqueo(usuario.bloqueado_hasta));
  }

  const correcta = await verificarPassword(password, usuario?.password_hash ?? (await obtenerHashDeRelleno()));
  // Solo quien conoce la contraseña llega a saber que la cuenta está desactivada.
  if (usuario && correcta && !usuario.activo) {
    throw new ErrorHttp(403, "Tu cuenta está desactivada. Pide a un administrador que la reactive.");
  }
  if (!usuario || !correcta) {
    if (usuario) {
      await registrarFalloDeLogin(sql, usuario.id);
      await registrarAuditoria(sql, usuario.correo, "inicio_sesion_fallido");
    }
    throw new ErrorHttp(401, "Correo o contraseña incorrectos");
  }

  await limpiarFallosDeLogin(sql, usuario.id);
  const token = crearToken();
  const expiraEn = new Date(Date.now() + DURACION_SESION_MS);
  await crearSesionDeUsuario(sql, hashToken(token), usuario.id, expiraEn);
  await registrarAuditoria(sql, usuario.correo, "inicio_sesion");
  return { token, expiraEn };
}

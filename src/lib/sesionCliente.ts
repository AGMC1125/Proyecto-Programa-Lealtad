import { cookies } from "next/headers";
import { obtenerSql } from "@/infrastructure/db/conexion";
import { buscarSesionDeCliente } from "@/infrastructure/db/repositorios/sesionesCliente";
import { ErrorHttp, noAutenticado } from "./errores";
import { hashToken } from "./seguridad";

// Cookie distinta a la del panel: una sesión de cliente nunca sirve para entrar al panel interno.
const NOMBRE_COOKIE = "sesion_portal";

export interface ClienteActual {
  clienteId: number;
  nombre: string;
  correo: string;
  debeCambiarPassword: boolean;
}

export async function guardarCookieDeCliente(token: string, expiraEn: Date): Promise<void> {
  (await cookies()).set(NOMBRE_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    expires: expiraEn,
  });
}

export async function leerTokenDeCliente(): Promise<string | undefined> {
  return (await cookies()).get(NOMBRE_COOKIE)?.value;
}

export async function borrarCookieDeCliente(): Promise<void> {
  (await cookies()).delete(NOMBRE_COOKIE);
}

export async function obtenerClienteActual(): Promise<ClienteActual | null> {
  const token = await leerTokenDeCliente();
  if (!token) return null;
  const sesion = await buscarSesionDeCliente(obtenerSql(), hashToken(token));
  if (!sesion) return null;
  return {
    clienteId: sesion.cliente_id,
    nombre: sesion.nombre,
    correo: sesion.correo,
    debeCambiarPassword: sesion.estado === "pendiente_cambio",
  };
}

// El cliente siempre sale de la sesión, nunca de la URL ni del cuerpo de la petición.
export async function exigirCliente(): Promise<ClienteActual> {
  const cliente = await obtenerClienteActual();
  if (!cliente) throw noAutenticado();
  return cliente;
}

// Mientras la contraseña sea temporal, el cliente solo puede cambiarla.
export async function exigirClienteActivo(): Promise<ClienteActual> {
  const cliente = await exigirCliente();
  if (cliente.debeCambiarPassword) throw new ErrorHttp(403, "Debes cambiar tu contraseña temporal antes de continuar");
  return cliente;
}

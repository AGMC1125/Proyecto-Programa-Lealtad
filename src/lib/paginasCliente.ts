import { cache } from "react";
import { redirect } from "next/navigation";
import { obtenerClienteActual, type ClienteActual } from "./sesionCliente";

// Una sola consulta de sesión por petición, aunque la pidan el marco y la página.
export const clienteDePagina = cache(obtenerClienteActual);

// Páginas del portal: sin sesión van al login; con contraseña temporal, al cambio obligatorio.
export async function requerirCliente(): Promise<ClienteActual> {
  const cliente = await clienteDePagina();
  if (!cliente) redirect("/portal/login");
  if (cliente.debeCambiarPassword) redirect("/portal/cambiar-password");
  return cliente;
}

export async function requerirClienteConPasswordTemporal(): Promise<ClienteActual> {
  const cliente = await clienteDePagina();
  if (!cliente) redirect("/portal/login");
  if (!cliente.debeCambiarPassword) redirect("/portal");
  return cliente;
}

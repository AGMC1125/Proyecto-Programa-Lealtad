import { connection } from "next/server";
import type { ZodType } from "zod";
import { ErrorHttp, solicitudInvalida } from "./errores";
import "./validacionEs";

// Convierte el resultado de una acción en respuesta JSON y los errores conocidos en su código HTTP.
export async function responder(accion: () => Promise<unknown>, estado = 200): Promise<Response> {
  // Fuera del try a propósito: las rutas se resuelven en cada petición, nunca durante la compilación.
  await connection();
  try {
    const resultado = await accion();
    if (resultado instanceof Response) return resultado;
    return resultado === undefined ? new Response(null, { status: 204 }) : Response.json(resultado, { status: estado });
  } catch (error) {
    if (error instanceof ErrorHttp) return Response.json({ error: error.message }, { status: error.estado });
    console.error(error);
    return Response.json({ error: "Error interno del servidor" }, { status: 500 });
  }
}

export async function leerJson<T>(request: Request, esquema: ZodType<T>): Promise<T> {
  let cuerpo: unknown;
  try {
    cuerpo = await request.json();
  } catch {
    throw solicitudInvalida("El cuerpo debe ser JSON válido");
  }
  const resultado = esquema.safeParse(cuerpo);
  if (!resultado.success) throw solicitudInvalida(resultado.error.issues[0]?.message ?? "Datos inválidos");
  return resultado.data;
}

export function idDeRuta(valor: string): number {
  const id = Number(valor);
  if (!Number.isInteger(id) || id <= 0) throw solicitudInvalida("Identificador inválido");
  return id;
}

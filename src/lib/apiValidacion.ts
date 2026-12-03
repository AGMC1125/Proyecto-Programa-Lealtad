import { connection } from "next/server";
import { validarTokenApi } from "@/application/tokens/tokensApi";
import { ErrorHttp } from "./errores";

// El evaluador consulta desde un navegador, por eso toda respuesta lleva CORS.
const CABECERAS_CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "Authorization, Content-Type",
  "Access-Control-Allow-Methods": "GET, OPTIONS",
  "Access-Control-Max-Age": "86400",
};

export const responderOpciones = () => new Response(null, { status: 204, headers: CABECERAS_CORS });

export async function responderConToken(request: Request, accion: () => Promise<unknown>): Promise<Response> {
  await connection();
  if (!(await validarTokenApi(request.headers.get("authorization")))) {
    return Response.json(
      { error: "Token ausente o inválido" },
      { status: 401, headers: { ...CABECERAS_CORS, "WWW-Authenticate": "Bearer" } },
    );
  }
  try {
    return Response.json(await accion(), { headers: CABECERAS_CORS });
  } catch (error) {
    if (error instanceof ErrorHttp) return Response.json({ error: error.message }, { status: error.estado, headers: CABECERAS_CORS });
    console.error(error);
    return Response.json({ error: "Error interno del servidor" }, { status: 500, headers: CABECERAS_CORS });
  }
}

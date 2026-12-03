export type Resultado<T> = { ok: true; datos: T } | { ok: false; error: string; estado: number };

const SIN_CONEXION = "No se pudo conectar con el servidor. Revisa tu conexión a internet e inténtalo de nuevo.";
const ERROR_DEL_SERVIDOR = "Ocurrió un error inesperado en el servidor. Inténtalo de nuevo en unos minutos; si continúa, avisa al administrador.";
const ERROR_GENERICO = "No se pudo completar la acción. Inténtalo de nuevo.";
const SIN_RESPUESTA = "El servidor tardó demasiado en responder. Inténtalo de nuevo.";
// Tiempo máximo de espera: sin él, una consulta colgada deja el botón cargando para siempre.
const ESPERA_MAXIMA_MS = 25_000;

// Los errores esperados (4xx) traen su explicación desde el servidor; los fallos internos no se muestran tal cual.
// El 502 (falla de una fuente externa) también llega ya explicado.
function mensajeDeError(estado: number, mensajeDelServidor: unknown): string {
  if (estado >= 500 && estado !== 502) return ERROR_DEL_SERVIDOR;
  return typeof mensajeDelServidor === "string" && mensajeDelServidor ? mensajeDelServidor : ERROR_GENERICO;
}

async function pedir<T>(url: string, opciones: RequestInit, esperaMs = ESPERA_MAXIMA_MS): Promise<Resultado<T>> {
  let respuesta: Response;
  try {
    respuesta = await fetch(url, { ...opciones, signal: AbortSignal.timeout(esperaMs) });
  } catch (error) {
    const agotado = error instanceof DOMException && error.name === "TimeoutError";
    return { ok: false, estado: 0, error: agotado ? SIN_RESPUESTA : SIN_CONEXION };
  }
  const datos = await respuesta.json().catch(() => null);
  if (respuesta.ok) return { ok: true, datos: datos as T };
  return { ok: false, estado: respuesta.status, error: mensajeDeError(respuesta.status, datos?.error) };
}

// esperaMs solo se sube en acciones largas, como la sincronización completa.
export function pedirJson<T = unknown>(
  url: string,
  metodo: "POST" | "PUT" | "PATCH" | "DELETE",
  cuerpo?: unknown,
  esperaMs?: number,
): Promise<Resultado<T>> {
  const opciones = {
    method: metodo,
    headers: cuerpo === undefined ? undefined : { "Content-Type": "application/json" },
    body: cuerpo === undefined ? undefined : JSON.stringify(cuerpo),
  };
  return pedir<T>(url, opciones, esperaMs);
}

export function pedirFormulario<T = unknown>(url: string, datos: FormData): Promise<Resultado<T>> {
  return pedir<T>(url, { method: "POST", body: datos });
}

// Descarga un archivo desde una ruta protegida; si el servidor responde con error, devuelve su explicación.
export async function descargarArchivo(url: string, nombreDeArchivo: string): Promise<Resultado<null>> {
  let respuesta: Response;
  try {
    respuesta = await fetch(url);
  } catch {
    return { ok: false, estado: 0, error: SIN_CONEXION };
  }
  if (!respuesta.ok) {
    const datos = await respuesta.json().catch(() => null);
    return { ok: false, estado: respuesta.status, error: mensajeDeError(respuesta.status, datos?.error) };
  }
  const enlace = document.createElement("a");
  enlace.href = URL.createObjectURL(await respuesta.blob());
  enlace.download = nombreDeArchivo;
  enlace.click();
  URL.revokeObjectURL(enlace.href);
  return { ok: true, datos: null };
}

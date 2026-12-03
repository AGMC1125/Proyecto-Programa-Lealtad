export type Resultado<T> = { ok: true; datos: T } | { ok: false; error: string };

// Envía JSON a una ruta de la API y devuelve el resultado o el mensaje de error que mandó el servidor.
export async function pedirJson<T = unknown>(url: string, metodo: "POST" | "PATCH" | "DELETE", cuerpo?: unknown): Promise<Resultado<T>> {
  const respuesta = await fetch(url, {
    method: metodo,
    headers: cuerpo === undefined ? undefined : { "Content-Type": "application/json" },
    body: cuerpo === undefined ? undefined : JSON.stringify(cuerpo),
  });
  const datos = await respuesta.json().catch(() => null);
  if (respuesta.ok) return { ok: true, datos: datos as T };
  return { ok: false, error: datos?.error ?? "No se pudo completar la acción" };
}

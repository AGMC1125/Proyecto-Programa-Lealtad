import { solicitudInvalida } from "@/lib/errores";

const EXTENSIONES: Record<string, string> = { "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp" };
const TAMANO_MAXIMO = 2 * 1024 * 1024;

const urlBase = () => process.env.NEXT_PUBLIC_SUPABASE_URL;

export const prefijoDeFotos = () => `${urlBase()}/storage/v1/object/public/recompensas/`;

// La clave de servicio solo se usa aquí, en el servidor; el navegador nunca la ve.
export async function subirFotoDeRecompensa(archivo: File): Promise<string> {
  const extension = EXTENSIONES[archivo.type];
  if (!extension) throw solicitudInvalida("La foto debe ser JPG, PNG o WEBP");
  if (archivo.size > TAMANO_MAXIMO) throw solicitudInvalida("La foto no debe pesar más de 2 MB");

  const clave = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!urlBase() || !clave) throw new Error("Faltan NEXT_PUBLIC_SUPABASE_URL o SUPABASE_SERVICE_ROLE_KEY");

  const nombre = `${crypto.randomUUID()}.${extension}`;
  const respuesta = await fetch(`${urlBase()}/storage/v1/object/recompensas/${nombre}`, {
    method: "POST",
    headers: { apikey: clave, "Content-Type": archivo.type },
    body: archivo,
  });
  if (!respuesta.ok) throw new Error(`Supabase Storage respondió ${respuesta.status}`);
  return `${prefijoDeFotos()}${nombre}`;
}

// Copia la miniatura de un producto a nuestro almacenamiento; si algo falla, la recompensa se crea sin foto.
export async function copiarFotoDesdeUrl(url: string): Promise<string | null> {
  try {
    if (new URL(url).protocol !== "https:") return null;
    const respuesta = await fetch(url, { signal: AbortSignal.timeout(8_000) });
    if (!respuesta.ok) return null;
    const tipo = respuesta.headers.get("content-type")?.split(";")[0] ?? "";
    return await subirFotoDeRecompensa(new File([await respuesta.blob()], "foto", { type: tipo }));
  } catch {
    return null;
  }
}

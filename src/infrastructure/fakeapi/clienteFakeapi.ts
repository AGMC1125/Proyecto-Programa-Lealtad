import type { RecursoFakeapi, RespuestaPagina } from "./tipos";

const TAMANO_PAGINA = 100;
const TIMEOUT_POR_PETICION_MS = 12_000;
const MAXIMO_INTENTOS = 4;
const ESPERA_MAXIMA_POR_LIMITE_MS = 30_000;

export class ErrorFakeapi extends Error {
  constructor(
    mensaje: string,
    readonly reintentable: boolean,
  ) {
    super(mensaje);
  }
}

const esperar = (ms: number) => new Promise((resolver) => setTimeout(resolver, ms));

// Tiempo a esperar tras un 429: usa Retry-After o, si no viene, el reinicio del límite (X-RateLimit-Reset).
function esperaPorLimite(respuesta: Response): number {
  const retryAfter = Number(respuesta.headers.get("Retry-After"));
  const reinicio = Number(respuesta.headers.get("X-RateLimit-Reset"));
  const espera = retryAfter > 0 ? retryAfter * 1000 : reinicio * 1000 - Date.now();
  if (!Number.isFinite(espera) || espera <= 0) return 1_000;
  if (espera > ESPERA_MAXIMA_POR_LIMITE_MS) {
    throw new ErrorFakeapi("Límite de peticiones agotado; el reinicio tarda más de lo permitido", false);
  }
  return espera;
}

export class ClienteFakeapi {
  private peticiones = 0;

  constructor(
    private readonly urlBase: string,
    private readonly apiKey: string,
  ) {}

  get totalPeticiones(): number {
    return this.peticiones;
  }

  async obtenerTodos<T>(recurso: RecursoFakeapi): Promise<T[]> {
    const registros: T[] = [];
    for (let pagina = 1; ; pagina++) {
      const respuesta = await this.obtenerPagina<T>(recurso, pagina);
      registros.push(...respuesta.data);
      if (!respuesta.meta.has_more) return registros;
    }
  }

  async obtenerPagina<T>(recurso: RecursoFakeapi, pagina: number, porPagina = TAMANO_PAGINA): Promise<RespuestaPagina<T>> {
    let ultimoError = new ErrorFakeapi("Sin intentos", true);

    for (let intento = 1; intento <= MAXIMO_INTENTOS; intento++) {
      this.peticiones += 1;
      try {
        const respuesta = await this.pedir(recurso, pagina, porPagina);
        if (respuesta.status === 429) {
          ultimoError = new ErrorFakeapi("La fuente respondió 429 (límite de peticiones)", true);
          await esperar(esperaPorLimite(respuesta));
          continue;
        }
        if (!respuesta.ok) throw new ErrorFakeapi(`La fuente respondió HTTP ${respuesta.status}`, respuesta.status >= 500);
        return (await respuesta.json()) as RespuestaPagina<T>;
      } catch (error) {
        if (error instanceof ErrorFakeapi && !error.reintentable) throw error;
        ultimoError = error instanceof ErrorFakeapi ? error : new ErrorFakeapi(`Fallo de red o tiempo agotado en ${recurso} página ${pagina}`, true);
        await esperar(intento * 500);
      }
    }
    throw ultimoError;
  }

  // Consulta puntual de un producto (importación al catálogo); null si la fuente no lo tiene.
  async obtenerProducto(id: number): Promise<unknown | null> {
    this.peticiones += 1;
    let respuesta: Response;
    try {
      respuesta = await this.pedirUrl(`${this.urlBase}/products/${id}`);
    } catch {
      throw new ErrorFakeapi(`Fallo de red o tiempo agotado al consultar el producto ${id}`, true);
    }
    if (respuesta.status === 404) return null;
    if (!respuesta.ok) throw new ErrorFakeapi(`La fuente respondió HTTP ${respuesta.status}`, respuesta.status >= 500);
    return ((await respuesta.json()) as { data?: unknown }).data ?? null;
  }

  private pedir(recurso: RecursoFakeapi, pagina: number, porPagina: number): Promise<Response> {
    return this.pedirUrl(`${this.urlBase}/${recurso}?per_page=${porPagina}&page=${pagina}`);
  }

  private pedirUrl(url: string): Promise<Response> {
    return fetch(url, {
      headers: { Authorization: `Bearer ${this.apiKey}` },
      signal: AbortSignal.timeout(TIMEOUT_POR_PETICION_MS),
      cache: "no-store",
    });
  }
}

export function crearClienteFakeapi(): ClienteFakeapi {
  const urlBase = process.env.FAKEAPI_BASE_URL;
  const apiKey = process.env.FAKEAPI_KEY;
  if (!urlBase || !apiKey) throw new Error("Faltan FAKEAPI_BASE_URL o FAKEAPI_KEY en las variables de entorno");
  return new ClienteFakeapi(urlBase, apiKey);
}

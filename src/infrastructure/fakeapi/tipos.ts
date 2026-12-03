export type RecursoFakeapi = "users" | "orders" | "payments" | "products";

export interface RespuestaPagina<T> {
  data: T[];
  meta: { total: number; page: number; per_page: number; total_pages: number; has_more: boolean };
}

// La fuente mezcla tipos de dato, por eso los campos llegan como unknown y se validan al normalizar.
export interface RegistroFuente {
  id?: unknown;
  created_at?: unknown;
  user?: { id?: unknown } | null;
  [campo: string]: unknown;
}

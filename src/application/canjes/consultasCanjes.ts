import { obtenerSql } from "@/infrastructure/db/conexion";
import { listarCanjesDelPanel } from "@/infrastructure/db/repositorios/consultasCanjes";

export const FILTROS_DE_ESTADO = ["pendiente", "entregado", "cancelado"] as const;

// Un estado desconocido en la URL se trata como "todos".
export function listarCanjes(estado: string) {
  const filtro = FILTROS_DE_ESTADO.find((valido) => valido === estado) ?? null;
  return listarCanjesDelPanel(obtenerSql(), filtro);
}

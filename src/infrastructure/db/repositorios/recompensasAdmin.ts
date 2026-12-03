import type { Nivel } from "@/domain/constantes";
import type { Ejecutor } from "../conexion";

export interface DatosGuardado {
  tipo: "producto" | "descuento";
  nombre: string;
  descripcion: string | null;
  fotoUrl: string | null;
  puntos: number;
  stock: number | null;
  nivelMinimo: Nivel;
  limitePorCliente: number | null;
  activo: boolean;
  descuentoTipo: "porcentaje" | "monto_fijo" | null;
  descuentoValor: number | null;
  compraMinima: number | null;
  vigenciaDias: number | null;
}

export interface FilaRecompensa {
  id: number;
  tipo: "producto" | "descuento";
  nombre: string;
  descripcion: string | null;
  foto_url: string | null;
  puntos: number;
  stock: number | null;
  nivel_minimo: Nivel;
  limite_por_cliente: number | null;
  activo: boolean;
  descuento_tipo: "porcentaje" | "monto_fijo" | null;
  descuento_valor: string | null;
  compra_minima: string | null;
  vigencia_dias: number | null;
  canjes: number;
}

export async function listarRecompensas(sql: Ejecutor): Promise<FilaRecompensa[]> {
  return sql<FilaRecompensa[]>`
    select r.id, r.tipo, r.nombre, r.descripcion, r.foto_url, r.puntos, r.stock, r.nivel_minimo, r.limite_por_cliente,
      r.activo, r.descuento_tipo, r.descuento_valor, r.compra_minima, r.vigencia_dias,
      (select count(*)::int from canjes c where c.recompensa_id = r.id and c.estado <> 'cancelado') as canjes
    from recompensas r order by r.activo desc, r.id desc`;
}

export async function buscarRecompensa(sql: Ejecutor, id: number): Promise<FilaRecompensa | undefined> {
  const [fila] = await sql<FilaRecompensa[]>`
    select r.id, r.tipo, r.nombre, r.descripcion, r.foto_url, r.puntos, r.stock, r.nivel_minimo, r.limite_por_cliente,
      r.activo, r.descuento_tipo, r.descuento_valor, r.compra_minima, r.vigencia_dias, 0 as canjes
    from recompensas r where r.id = ${id}`;
  return fila;
}

const columnas = (d: DatosGuardado) => ({
  tipo: d.tipo,
  nombre: d.nombre,
  descripcion: d.descripcion,
  foto_url: d.fotoUrl,
  puntos: d.puntos,
  stock: d.stock,
  nivel_minimo: d.nivelMinimo,
  limite_por_cliente: d.limitePorCliente,
  activo: d.activo,
  descuento_tipo: d.descuentoTipo,
  descuento_valor: d.descuentoValor,
  compra_minima: d.compraMinima,
  vigencia_dias: d.vigenciaDias,
});

export async function insertarRecompensa(sql: Ejecutor, datos: DatosGuardado): Promise<number> {
  const [fila] = await sql<{ id: number }[]>`insert into recompensas ${sql(columnas(datos))} returning id`;
  return fila.id;
}

export async function actualizarRecompensa(sql: Ejecutor, id: number, datos: DatosGuardado): Promise<boolean> {
  const filas = await sql`update recompensas set ${sql(columnas(datos))} where id = ${id} returning id`;
  return filas.length > 0;
}

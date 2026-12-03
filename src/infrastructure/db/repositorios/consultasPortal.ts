import type { Nivel } from "@/domain/constantes";
import type { Ejecutor } from "../conexion";

export async function datosDeFidelizacion(sql: Ejecutor, clienteId: number) {
  const [fila] = await sql<{ puntos_ganados: number; gasto_12m: string; nivel: Nivel }[]>`
    select puntos_ganados, gasto_12m, nivel from fidelizacion_clientes where cliente_id = ${clienteId}`;
  return fila;
}

export async function historialDePuntos(sql: Ejecutor, clienteId: number) {
  return sql<{ id: number; fecha: string; tipo: string; referencia: string; puntos: number }[]>`
    select id, fecha::text as fecha, tipo, referencia, puntos from movimientos_puntos
    where cliente_id = ${clienteId} order by fecha desc, id desc limit 500`;
}

export interface FilaCatalogo {
  id: number;
  tipo: "producto" | "descuento";
  nombre: string;
  descripcion: string | null;
  foto_url: string | null;
  puntos: number;
  stock: number | null;
  nivel_minimo: Nivel;
  limite_por_cliente: number | null;
  descuento_tipo: "porcentaje" | "monto_fijo" | null;
  descuento_valor: string | null;
  compra_minima: string | null;
  vigencia_dias: number | null;
  canjes_previos: number;
}

export async function catalogoParaCliente(sql: Ejecutor, clienteId: number) {
  return sql<FilaCatalogo[]>`
    select r.id, r.tipo, r.nombre, r.descripcion, r.foto_url, r.puntos, r.stock, r.nivel_minimo, r.limite_por_cliente,
      r.descuento_tipo, r.descuento_valor, r.compra_minima, r.vigencia_dias,
      (select count(*)::int from canjes c where c.cliente_id = ${clienteId} and c.recompensa_id = r.id and c.estado <> 'cancelado') as canjes_previos
    from recompensas r where r.activo order by r.puntos, r.id`;
}

export interface FilaCanje {
  id: number;
  recompensa: string;
  tipo: "producto" | "descuento";
  puntos: number;
  estado: "pendiente" | "entregado" | "cancelado";
  creado_en: Date;
  cupon_codigo: string | null;
  cupon_estado: "vigente" | "usado" | "vencido" | "cancelado" | null;
  cupon_vence_en: Date | null;
}

// Un cupón vigente cuya fecha ya pasó se muestra como vencido aunque la fila aún diga vigente.
export async function canjesDelCliente(sql: Ejecutor, clienteId: number) {
  return sql<FilaCanje[]>`
    select c.id, r.nombre as recompensa, r.tipo, c.puntos, c.estado, c.creado_en,
      cu.codigo as cupon_codigo,
      case when cu.estado = 'vigente' and cu.vence_en <= now() then 'vencido' else cu.estado end as cupon_estado,
      cu.vence_en as cupon_vence_en
    from canjes c
    join recompensas r on r.id = c.recompensa_id
    left join cupones cu on cu.canje_id = c.id
    where c.cliente_id = ${clienteId} order by c.id desc`;
}

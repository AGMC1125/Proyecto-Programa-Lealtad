import type { Ejecutor } from "../conexion";

export interface FilaCanjePanel {
  id: number;
  cliente_id: number;
  cliente: string;
  recompensa: string;
  tipo: "producto" | "descuento";
  puntos: number;
  estado: "pendiente" | "entregado" | "cancelado";
  creado_en: Date;
  cupon_codigo: string | null;
  cupon_estado: "vigente" | "usado" | "vencido" | "cancelado" | null;
  cupon_vence_en: Date | null;
}

export const LIMITE_CANJES = 100;

// estado null trae todos. Un cupón vigente cuya fecha ya pasó se muestra como vencido.
export async function listarCanjesDelPanel(sql: Ejecutor, estado: string | null) {
  return sql<FilaCanjePanel[]>`
    select c.id, c.cliente_id, cl.nombre as cliente, r.nombre as recompensa, r.tipo, c.puntos, c.estado, c.creado_en,
      cu.codigo as cupon_codigo,
      case when cu.estado = 'vigente' and cu.vence_en <= now() then 'vencido' else cu.estado end as cupon_estado,
      cu.vence_en as cupon_vence_en
    from canjes c
    join clientes cl on cl.id = c.cliente_id
    join recompensas r on r.id = c.recompensa_id
    left join cupones cu on cu.canje_id = c.id
    where ${estado}::text is null or c.estado = ${estado}
    order by c.id desc limit ${LIMITE_CANJES}`;
}

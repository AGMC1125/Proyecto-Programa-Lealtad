import type { Ejecutor } from "../conexion";

export async function marcarCuponesVencidos(sql: Ejecutor): Promise<number> {
  const filas = await sql`update cupones set estado = 'vencido' where estado = 'vigente' and vence_en <= now() returning id`;
  return filas.length;
}

export interface CuponPorVencer {
  codigo: string;
  vence_en: Date;
  cliente_id: number;
  recompensa: string;
}

// Solo los que aún no tienen aviso: el código del cupón aparece en el texto de su notificación.
export async function cuponesPorVencerSinAviso(sql: Ejecutor, dias: number) {
  return sql<CuponPorVencer[]>`
    select cu.codigo, cu.vence_en, c.cliente_id, r.nombre as recompensa
    from cupones cu
    join canjes c on c.id = cu.canje_id
    join recompensas r on r.id = c.recompensa_id
    where cu.estado = 'vigente' and cu.vence_en > now() and cu.vence_en <= now() + make_interval(days => ${dias})
      and not exists (
        select 1 from notificaciones n
        where n.cliente_id = c.cliente_id and n.tipo = 'cupon_por_vencer' and position(cu.codigo in n.mensaje) > 0
      )`;
}

import type { ClienteNormalizado, PagoNormalizado, PedidoNormalizado } from "@/infrastructure/fakeapi/normalizar";
import type { Ejecutor } from "../conexion";
import { enLotes } from "../lotes";

const LOTE = 500;

// Con acceso al portal el correo es el usuario de entrada: la sincronización no lo cambia para no dejar al cliente fuera.
export async function guardarClientes(sql: Ejecutor, clientes: ClienteNormalizado[]): Promise<void> {
  for (const lote of enLotes(clientes, LOTE)) {
    const filas = lote.map((c) => ({
      id: c.id,
      nombre: c.nombre,
      correo: c.correo,
      telefono: c.telefono,
      dob: c.dob,
      creado_origen_en: c.creadoOrigenEn,
    }));
    await sql`
      insert into clientes ${sql(filas)}
      on conflict (id) do update set
        nombre = excluded.nombre,
        correo = case
          when exists (select 1 from cuentas_portal cp where cp.cliente_id = clientes.id and cp.estado <> 'sin_acceso')
          then clientes.correo else excluded.correo end,
        telefono = excluded.telefono,
        dob = excluded.dob, creado_origen_en = excluded.creado_origen_en`;
  }
}

export async function guardarPedidos(sql: Ejecutor, pedidos: PedidoNormalizado[]): Promise<void> {
  for (const lote of enLotes(pedidos, LOTE)) {
    const filas = lote.map((p) => ({
      id: p.id,
      cliente_id: p.clienteId,
      estado: p.estado,
      estado_pago: p.estadoPago,
      total: p.total,
      creado_en: p.creadoEn,
    }));
    await sql`
      insert into pedidos ${sql(filas)}
      on conflict (id) do update set
        cliente_id = excluded.cliente_id, estado = excluded.estado, estado_pago = excluded.estado_pago,
        total = excluded.total, creado_en = excluded.creado_en`;
  }
}

export async function guardarPagos(sql: Ejecutor, pagos: PagoNormalizado[]): Promise<void> {
  for (const lote of enLotes(pagos, LOTE)) {
    const filas = lote.map((p) => ({
      id: p.id,
      cliente_id: p.clienteId,
      pedido_id: p.pedidoId,
      monto: p.monto,
      moneda: p.moneda,
      estado: p.estado,
      pagado_en: p.pagadoEn,
      creado_en: p.creadoEn,
    }));
    await sql`
      insert into pagos ${sql(filas)}
      on conflict (id) do update set
        cliente_id = excluded.cliente_id, pedido_id = excluded.pedido_id, monto = excluded.monto,
        moneda = excluded.moneda, estado = excluded.estado, pagado_en = excluded.pagado_en,
        creado_en = excluded.creado_en`;
  }
}

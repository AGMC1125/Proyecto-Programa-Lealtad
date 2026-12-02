import { monedaSoportada } from "@/domain/moneda";
import type { PagoDominio, PedidoDominio } from "@/domain/tipos";
import { aEntero, aFechaIso, aNumero, aTexto } from "./convertidores";
import type { RegistroFuente } from "./tipos";

export interface Inconsistencia {
  fuente: "users" | "orders" | "payments";
  referencia: string;
  motivo: string;
}

export interface ClienteNormalizado {
  id: number;
  nombre: string;
  correo: string | null;
  telefono: string | null;
  dob: string | null;
  creadoOrigenEn: string | null;
}

export interface PedidoNormalizado extends PedidoDominio {
  total: number | null;
}

export interface PagoNormalizado extends PagoDominio {
  pedidoId: number | null;
}

export interface Normalizado<T> {
  validos: T[];
  inconsistencias: Inconsistencia[];
}

export function normalizarUsuarios(registros: RegistroFuente[]): Normalizado<ClienteNormalizado> {
  const validos = new Map<number, ClienteNormalizado>();
  const inconsistencias: Inconsistencia[] = [];

  for (const registro of registros) {
    const id = aEntero(registro.id);
    if (id === null) {
      inconsistencias.push({ fuente: "users", referencia: String(registro.id), motivo: "id de cliente inválido" });
    } else if (validos.has(id)) {
      inconsistencias.push({ fuente: "users", referencia: `user:${id}`, motivo: "cliente repetido en la fuente" });
    } else {
      validos.set(id, {
        id,
        nombre: aTexto(registro.name) ?? `Cliente ${id}`,
        correo: aTexto(registro.email),
        telefono: aTexto(registro.phone),
        dob: aTexto(registro.dob),
        creadoOrigenEn: aFechaIso(registro.created_at),
      });
    }
  }
  return { validos: [...validos.values()], inconsistencias };
}

export function normalizarPedidos(registros: RegistroFuente[], idsClientes: Set<number>): Normalizado<PedidoNormalizado> {
  const validos = new Map<number, PedidoNormalizado>();
  const inconsistencias: Inconsistencia[] = [];
  const descartar = (id: unknown, motivo: string) =>
    inconsistencias.push({ fuente: "orders", referencia: `orden:${String(id)}`, motivo });

  for (const registro of registros) {
    const id = aEntero(registro.id);
    const clienteId = aEntero(registro.user?.id);
    const creadoEn = aFechaIso(registro.created_at);
    const estado = aTexto(registro.status)?.toLowerCase();
    const estadoPago = aTexto(registro.payment_status)?.toLowerCase();

    if (id === null || creadoEn === null || !estado || !estadoPago) descartar(registro.id, "faltan datos obligatorios del pedido");
    else if (clienteId === null || !idsClientes.has(clienteId)) descartar(id, "el cliente no existe en /users");
    else if (validos.has(id)) descartar(id, "pedido repetido en la fuente");
    else validos.set(id, { id, clienteId, estado, estadoPago, creadoEn, total: aNumero(registro.total) });
  }
  return { validos: [...validos.values()], inconsistencias };
}

export function normalizarPagos(
  registros: RegistroFuente[],
  idsClientes: Set<number>,
  idsPedidos: Set<number>,
): Normalizado<PagoNormalizado> {
  const validos = new Map<number, PagoNormalizado>();
  const inconsistencias: Inconsistencia[] = [];
  const anotar = (id: unknown, motivo: string) =>
    inconsistencias.push({ fuente: "payments", referencia: `pago:${String(id)}`, motivo });

  for (const registro of registros) {
    const id = aEntero(registro.id);
    const clienteId = aEntero(registro.user?.id);
    const monto = aNumero(registro.amount);
    const moneda = aTexto(registro.currency)?.toUpperCase();
    const estado = aTexto(registro.status)?.toLowerCase();
    const creadoEn = aFechaIso(registro.created_at);

    if (id === null || monto === null || monto < 0 || !moneda || !estado || creadoEn === null) {
      anotar(registro.id, "faltan datos obligatorios o el monto no es válido");
      continue;
    }
    if (clienteId === null || !idsClientes.has(clienteId)) anotar(id, "el cliente no existe en /users");
    else if (validos.has(id)) anotar(id, "pago repetido en la fuente");
    else {
      const pedidoId = aEntero((registro.metadata as { order_id?: unknown } | undefined)?.order_id);
      if (pedidoId === null || !idsPedidos.has(pedidoId)) anotar(id, "el pago referencia un pedido que no existe");
      if (!monedaSoportada(moneda)) anotar(id, `moneda no soportada: ${moneda}`);
      validos.set(id, { id, clienteId, monto, moneda, estado, pagadoEn: aFechaIso(registro.paid_at), creadoEn, pedidoId });
    }
  }
  return { validos: [...validos.values()], inconsistencias };
}

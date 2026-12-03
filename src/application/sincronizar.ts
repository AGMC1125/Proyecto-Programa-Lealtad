import { mantenerCupones } from "@/application/cupones/mantenimientoCupones";
import { calcularFidelizacion } from "@/domain/fidelizacion";
import type { PagoDominio, PedidoDominio } from "@/domain/tipos";
import { obtenerSql } from "@/infrastructure/db/conexion";
import { guardarClientes, guardarPagos, guardarPedidos } from "@/infrastructure/db/repositorios/datosFuente";
import {
  guardarFidelizacion,
  reemplazarMovimientos,
  type ResultadoDeCliente,
} from "@/infrastructure/db/repositorios/puntos";
import {
  crearCuentasPortalFaltantes,
  hayCorridaEnCurso,
  iniciarCorrida,
  reemplazarInconsistencias,
  terminarCorrida,
} from "@/infrastructure/db/repositorios/sincronizaciones";
import { crearClienteFakeapi } from "@/infrastructure/fakeapi/clienteFakeapi";
import { normalizarPagos, normalizarPedidos, normalizarUsuarios } from "@/infrastructure/fakeapi/normalizar";
import type { RegistroFuente } from "@/infrastructure/fakeapi/tipos";

export interface ResumenSincronizacion {
  clientes: number;
  pedidos: number;
  pagos: number;
  inconsistencias: number;
  peticiones: number;
}

export class SincronizacionEnCurso extends Error {
  constructor() {
    super("Ya hay una sincronización en curso");
  }
}

function agruparPorCliente<T extends { clienteId: number }>(items: T[]): Map<number, T[]> {
  const grupos = new Map<number, T[]>();
  for (const item of items) {
    const grupo = grupos.get(item.clienteId) ?? [];
    grupo.push(item);
    grupos.set(item.clienteId, grupo);
  }
  return grupos;
}

// Idempotente: repetirla con los mismos datos de la fuente deja la base igual.
export async function sincronizar(): Promise<ResumenSincronizacion> {
  const sql = obtenerSql();
  if (await hayCorridaEnCurso(sql)) throw new SincronizacionEnCurso();

  const corridaId = await iniciarCorrida(sql);
  const fakeapi = crearClienteFakeapi();

  try {
    const [usuarios, pedidosFuente, pagosFuente] = await Promise.all([
      fakeapi.obtenerTodos<RegistroFuente>("users"),
      fakeapi.obtenerTodos<RegistroFuente>("orders"),
      fakeapi.obtenerTodos<RegistroFuente>("payments"),
    ]);

    const clientes = normalizarUsuarios(usuarios);
    const idsClientes = new Set(clientes.validos.map((c) => c.id));
    const pedidos = normalizarPedidos(pedidosFuente, idsClientes);
    const pagos = normalizarPagos(pagosFuente, idsClientes, new Set(pedidos.validos.map((p) => p.id)));
    const inconsistencias = [...clientes.inconsistencias, ...pedidos.inconsistencias, ...pagos.inconsistencias];

    const pagosPorCliente = agruparPorCliente<PagoDominio>(pagos.validos);
    const pedidosPorCliente = agruparPorCliente<PedidoDominio>(pedidos.validos);
    const resultados: ResultadoDeCliente[] = clientes.validos.map((cliente) => ({
      clienteId: cliente.id,
      resultado: calcularFidelizacion(pagosPorCliente.get(cliente.id) ?? [], pedidosPorCliente.get(cliente.id) ?? []),
    }));

    await sql.begin(async (tx) => {
      await guardarClientes(tx, clientes.validos);
      await guardarPedidos(tx, pedidos.validos);
      await guardarPagos(tx, pagos.validos);
      await reemplazarMovimientos(tx, resultados);
      await guardarFidelizacion(tx, resultados);
      await reemplazarInconsistencias(tx, inconsistencias);
      await crearCuentasPortalFaltantes(tx);
      await mantenerCupones(tx);
    });

    const resumen: ResumenSincronizacion = {
      clientes: clientes.validos.length,
      pedidos: pedidos.validos.length,
      pagos: pagos.validos.length,
      inconsistencias: inconsistencias.length,
      peticiones: fakeapi.totalPeticiones,
    };
    await terminarCorrida(sql, corridaId, "exitosa", resumen.peticiones, JSON.stringify(resumen));
    return resumen;
  } catch (error) {
    const mensaje = error instanceof Error ? error.message : "Error desconocido";
    await terminarCorrida(sql, corridaId, "fallida", fakeapi.totalPeticiones, mensaje);
    throw error;
  }
}

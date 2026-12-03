import { obtenerSql } from "@/infrastructure/db/conexion";
import { saldoDePuntos } from "@/infrastructure/db/repositorios/canjes";
import {
  buscarClienteDetalle,
  buscarClientes,
  clientesEnRiesgo,
  contarClientes,
  nombresDeClientes,
  pagosDeCliente,
  pedidosDeCliente,
} from "@/infrastructure/db/repositorios/consultasClientes";
import { movimientosDeCliente } from "@/infrastructure/db/repositorios/consultasFidelizacion";
import { noEncontrado } from "@/lib/errores";
import { listaDeCumpleanos } from "../fidelizacion/consultasValidacion";

export const POR_PAGINA = 20;

export async function listarClientes(termino: string, pagina: number) {
  const sql = obtenerSql();
  // Se escapan los comodines para que lo que escribe el usuario se busque tal cual.
  const patron = `%${termino.replace(/[\\%_]/g, "\\$&")}%`;
  const [clientes, total] = await Promise.all([
    buscarClientes(sql, termino, patron, POR_PAGINA, (pagina - 1) * POR_PAGINA),
    contarClientes(sql, termino, patron),
  ]);
  return { clientes, total, paginas: Math.max(1, Math.ceil(total / POR_PAGINA)) };
}

// Los montos (gasto, pedidos y pagos) solo se consultan si el usuario tiene el permiso de verlos.
export async function detalleDeCliente(id: number, conMontos: boolean) {
  const sql = obtenerSql();
  const cliente = await buscarClienteDetalle(sql, id);
  if (!cliente) throw noEncontrado("Cliente no encontrado");

  const [puntosDisponibles, movimientos, pedidos, pagos] = await Promise.all([
    saldoDePuntos(sql, id),
    movimientosDeCliente(sql, id),
    conMontos ? pedidosDeCliente(sql, id) : Promise.resolve(null),
    conMontos ? pagosDeCliente(sql, id) : Promise.resolve(null),
  ]);
  return {
    cliente: { ...cliente, gasto_12m: conMontos ? Number(cliente.gasto_12m) : null },
    puntosDisponibles,
    movimientos: [...movimientos].reverse(),
    pedidos,
    pagos,
  };
}

export const listaDeClientesEnRiesgo = () => clientesEnRiesgo(obtenerSql());

export async function cumpleanosConNombre() {
  const cumpleanos = await listaDeCumpleanos();
  const clientes = await nombresDeClientes(obtenerSql(), cumpleanos.map((c) => c.cliente_id));
  return cumpleanos
    .flatMap(({ cliente_id, fecha_cumpleanos }) => {
      const cliente = clientes.find((c) => c.id === cliente_id);
      return cliente ? [{ ...cliente, fecha: fecha_cumpleanos }] : [];
    })
    .sort((a, b) => a.fecha.localeCompare(b.fecha) || a.nombre.localeCompare(b.nombre));
}

import { fechaCumpleanosEnVentana } from "@/domain/cumpleanos";
import { obtenerSql } from "@/infrastructure/db/conexion";
import {
  buscarFidelizacion,
  listarClientesEnRiesgo,
  listarFechasDeNacimiento,
  movimientosDeCliente,
} from "@/infrastructure/db/repositorios/consultasFidelizacion";
import { noEncontrado } from "@/lib/errores";

export async function detalleParaValidacion(clienteId: number) {
  const sql = obtenerSql();
  const fidelizacion = await buscarFidelizacion(sql, clienteId);
  if (!fidelizacion) throw noEncontrado("Cliente no encontrado");

  const movimientos = await movimientosDeCliente(sql, clienteId);
  // Los canjes restan y las devoluciones suman, por eso el disponible es la suma de todos los movimientos.
  const disponibles = movimientos.reduce((total, movimiento) => total + movimiento.puntos, 0);

  return {
    cliente_id: clienteId,
    puntos: fidelizacion.puntos_ganados,
    puntos_disponibles: disponibles,
    nivel: fidelizacion.nivel,
    gasto_12m: Number(fidelizacion.gasto_12m),
    en_riesgo: fidelizacion.en_riesgo,
    dias_sin_actividad: fidelizacion.dias_sin_actividad,
    movimientos,
  };
}

export const listaDeRiesgo = () => listarClientesEnRiesgo(obtenerSql());

export async function listaDeCumpleanos() {
  const clientes = await listarFechasDeNacimiento(obtenerSql());
  return clientes.flatMap(({ id, dob }) => {
    const fecha = fechaCumpleanosEnVentana(dob);
    return fecha ? [{ cliente_id: id, fecha_cumpleanos: fecha }] : [];
  });
}

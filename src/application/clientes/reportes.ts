import { aCsv } from "@/domain/csv";
import { cumpleanosConNombre, listaDeClientesEnRiesgo } from "./consultasClientes";

export const REPORTES = ["riesgo", "cumpleanos"] as const;
export type NombreDeReporte = (typeof REPORTES)[number];

export const esReporte = (valor: string): valor is NombreDeReporte => (REPORTES as readonly string[]).includes(valor);

export async function generarReporte(nombre: NombreDeReporte): Promise<string> {
  if (nombre === "riesgo") {
    const clientes = await listaDeClientesEnRiesgo();
    return aCsv(
      ["cliente_id", "nombre", "nivel", "puntos_ganados", "dias_sin_actividad"],
      clientes.map((c) => [c.id, c.nombre, c.nivel, c.puntos_ganados, c.dias_sin_actividad]),
    );
  }
  const clientes = await cumpleanosConNombre();
  return aCsv(
    ["cliente_id", "nombre", "nivel", "fecha_cumpleanos"],
    clientes.map((c) => [c.id, c.nombre, c.nivel, c.fecha]),
  );
}

import { z } from "zod";
import { NIVELES } from "@/domain/constantes";
import { motivoRecompensaInvalida } from "@/domain/recompensa";
import { obtenerSql } from "@/infrastructure/db/conexion";
import { registrarAuditoria } from "@/infrastructure/db/repositorios/auditoria";
import {
  actualizarRecompensa,
  buscarRecompensa,
  insertarRecompensa,
  listarRecompensas,
} from "@/infrastructure/db/repositorios/recompensasAdmin";
import { prefijoDeFotos } from "@/infrastructure/storage/fotos";
import { noEncontrado, solicitudInvalida } from "@/lib/errores";

const textoOpcional = (maximo: number) => z.string().trim().max(maximo).nullable().transform((valor) => valor || null);

export const esquemaRecompensa = z.object({
  tipo: z.enum(["producto", "descuento"]),
  nombre: z.string().trim().min(2, "El nombre es muy corto").max(80),
  descripcion: textoOpcional(300),
  fotoUrl: z.string().nullable(),
  puntos: z.number().int("Los puntos deben ser un número entero").positive("Los puntos deben ser mayores a 0"),
  stock: z.number().int().min(0, "El stock no puede ser negativo").nullable(),
  nivelMinimo: z.enum(NIVELES),
  limitePorCliente: z.number().int().positive().nullable(),
  activo: z.boolean(),
  descuentoTipo: z.enum(["porcentaje", "monto_fijo"]).nullable(),
  descuentoValor: z.number().positive("El valor del descuento debe ser mayor a 0").nullable(),
  compraMinima: z.number().positive().nullable(),
  vigenciaDias: z.number().int().positive("La vigencia debe ser de al menos 1 día").nullable(),
});

export type DatosRecompensaEntrada = z.infer<typeof esquemaRecompensa>;

// Solo se aceptan fotos subidas a nuestro bucket y se descartan los campos que no corresponden al tipo.
function validarYNormalizar(datos: DatosRecompensaEntrada): DatosRecompensaEntrada {
  const motivo = motivoRecompensaInvalida(datos);
  if (motivo) throw solicitudInvalida(motivo);
  if (datos.fotoUrl && !datos.fotoUrl.startsWith(prefijoDeFotos())) throw solicitudInvalida("La foto no es válida");
  if (datos.tipo === "producto") return { ...datos, descuentoTipo: null, descuentoValor: null, compraMinima: null, vigenciaDias: null };
  return datos;
}

export const consultarRecompensas = () => listarRecompensas(obtenerSql());

export async function consultarRecompensa(id: number) {
  const recompensa = await buscarRecompensa(obtenerSql(), id);
  if (!recompensa) throw noEncontrado("Recompensa no encontrada");
  return recompensa;
}

export async function altaDeRecompensa(entrada: DatosRecompensaEntrada, actor: string): Promise<{ id: number }> {
  const sql = obtenerSql();
  const id = await insertarRecompensa(sql, validarYNormalizar(entrada));
  await registrarAuditoria(sql, actor, "recompensa_creada", `${entrada.nombre} (#${id})`);
  return { id };
}

export async function modificarRecompensa(id: number, entrada: DatosRecompensaEntrada, actor: string): Promise<void> {
  const sql = obtenerSql();
  if (!(await actualizarRecompensa(sql, id, validarYNormalizar(entrada)))) throw noEncontrado("Recompensa no encontrada");
  await registrarAuditoria(sql, actor, "recompensa_modificada", `${entrada.nombre} (#${id})`);
}

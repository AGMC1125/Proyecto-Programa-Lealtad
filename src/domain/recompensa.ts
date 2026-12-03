export interface DatosRecompensa {
  tipo: "producto" | "descuento";
  stock: number | null;
  descuentoTipo: "porcentaje" | "monto_fijo" | null;
  descuentoValor: number | null;
  vigenciaDias: number | null;
}

// Un producto necesita stock; un descuento necesita tipo, valor y vigencia (el stock es opcional: puede ser ilimitado).
export function motivoRecompensaInvalida(datos: DatosRecompensa): string | null {
  if (datos.tipo === "producto") return datos.stock === null ? "Un producto necesita indicar su stock" : null;
  if (!datos.descuentoTipo || datos.descuentoValor === null) return "El descuento necesita su tipo y su valor";
  if (datos.descuentoTipo === "porcentaje" && datos.descuentoValor > 100) return "El porcentaje no puede ser mayor a 100";
  if (datos.vigenciaDias === null) return "El descuento necesita su vigencia en días";
  return null;
}

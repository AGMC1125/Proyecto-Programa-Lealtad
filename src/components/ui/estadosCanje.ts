export type Tono = "neutro" | "marca" | "exito" | "aviso" | "peligro";

export const ESTADOS_CANJE: Record<string, { texto: string; tono: Tono }> = {
  pendiente: { texto: "Pendiente", tono: "aviso" },
  entregado: { texto: "Entregado", tono: "exito" },
  cancelado: { texto: "Cancelado", tono: "neutro" },
};

export const ESTADOS_CUPON: Record<string, { texto: string; tono: Tono }> = {
  vigente: { texto: "Vigente", tono: "exito" },
  usado: { texto: "Usado", tono: "neutro" },
  vencido: { texto: "Vencido", tono: "peligro" },
  cancelado: { texto: "Cancelado", tono: "neutro" },
};

interface EstadoDeCanje {
  estado: string;
  cupon_estado: string | null;
}

// Solo se puede cancelar mientras esté pendiente y, si tiene cupón, mientras siga vigente.
export const sePuedeCancelar = (c: EstadoDeCanje) => c.estado === "pendiente" && (c.cupon_estado === null || c.cupon_estado === "vigente");

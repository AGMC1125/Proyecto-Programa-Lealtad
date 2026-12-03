import { NIVELES, type Nivel } from "./constantes";

export interface RecompensaParaCanje {
  activo: boolean;
  stock: number | null;
  puntos: number;
  nivelMinimo: Nivel;
  limitePorCliente: number | null;
}

export interface SituacionDelCliente {
  nivel: Nivel;
  saldo: number;
  canjesPrevios: number;
}

// Devuelve el primer motivo por el que no se puede canjear, o null si todo cumple.
export function motivoDeRechazo(recompensa: RecompensaParaCanje, cliente: SituacionDelCliente): string | null {
  if (!recompensa.activo) return "La recompensa no está disponible";
  if (recompensa.stock !== null && recompensa.stock <= 0) return "La recompensa está agotada";
  if (NIVELES.indexOf(cliente.nivel) < NIVELES.indexOf(recompensa.nivelMinimo)) {
    return `Esta recompensa requiere nivel ${recompensa.nivelMinimo} o superior`;
  }
  if (recompensa.limitePorCliente !== null && cliente.canjesPrevios >= recompensa.limitePorCliente) {
    return `Se alcanzó el límite de ${recompensa.limitePorCliente} canje(s) por cliente para esta recompensa`;
  }
  if (cliente.saldo < recompensa.puntos) {
    return `Puntos insuficientes: se requieren ${recompensa.puntos} y el saldo es ${cliente.saldo}`;
  }
  return null;
}

export interface CuponParaCancelar {
  estado: string;
  venceEn: Date;
}

// Un canje solo se cancela mientras esté pendiente; un cupón vencido no devuelve puntos.
export function motivoNoCancelable(estadoCanje: string, cupon: CuponParaCancelar | null, ahora: Date): string | null {
  if (estadoCanje === "cancelado") return "El canje ya está cancelado";
  if (estadoCanje === "entregado") return "El canje ya fue entregado o aplicado y no puede cancelarse";
  if (cupon && (cupon.estado !== "vigente" || cupon.venceEn <= ahora)) return "El cupón venció y no devuelve puntos";
  return null;
}

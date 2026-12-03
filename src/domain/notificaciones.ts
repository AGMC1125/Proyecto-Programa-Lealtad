export type TipoNotificacion = "canje_registrado" | "canje_entregado" | "canje_cancelado" | "cupon_por_vencer";

// Un cupón vigente que vence en este número de días o menos genera un aviso en el portal.
export const DIAS_AVISO_VENCIMIENTO = 3;

export const mensajeCanjeRegistrado = (recompensa: string, cuponCodigo: string | null) =>
  cuponCodigo
    ? `Registramos tu canje de «${recompensa}». Tu cupón es ${cuponCodigo}.`
    : `Registramos tu canje de «${recompensa}». Te avisaremos cuando esté entregado.`;

export const mensajeCanjeEntregado = (recompensa: string, esCupon: boolean) =>
  esCupon ? `Tu cupón de «${recompensa}» fue aplicado.` : `Tu canje de «${recompensa}» ya fue entregado.`;

export const mensajeCanjeCancelado = (recompensa: string, puntos: number) =>
  `Cancelamos tu canje de «${recompensa}» y te devolvimos ${puntos} puntos.`;

// El texto incluye el código: así se reconoce que ese cupón ya fue avisado y no se repite en cada sincronización.
// Sin punto final: la fecha formateada ya termina en "p.m." o "a.m.".
export const mensajeCuponPorVencer = (codigo: string, recompensa: string, vence: string) =>
  `Tu cupón ${codigo} de «${recompensa}» vence el ${vence}`;

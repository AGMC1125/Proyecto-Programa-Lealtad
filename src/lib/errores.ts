export class ErrorHttp extends Error {
  constructor(
    readonly estado: number,
    mensaje: string,
  ) {
    super(mensaje);
  }
}

export const noAutenticado = () => new ErrorHttp(401, "Inicia sesión para continuar");
export const sinPermiso = () => new ErrorHttp(403, "No tienes permiso para esta acción");
export const solicitudInvalida = (mensaje: string) => new ErrorHttp(400, mensaje);
export const noEncontrado = (mensaje: string) => new ErrorHttp(404, mensaje);
export const conflicto = (mensaje: string) => new ErrorHttp(409, mensaje);
export const demasiadosIntentos = (mensaje: string) => new ErrorHttp(429, mensaje);

export interface OfertaSugerida {
  nombre: string;
  puntos: number;
}

const primerNombre = (nombre: string) => nombre.trim().split(/\s+/)[0] ?? "";

// Invita a canjear el descuento más accesible del catálogo; si no hay ninguno activo, invita a revisar las recompensas.
const invitacion = (oferta: OfertaSugerida | null) =>
  oferta
    ? `Entra a tu portal de lealtad y canjea tu cupón «${oferta.nombre}» desde ${oferta.puntos.toLocaleString("es-MX")} puntos.`
    : "Entra a tu portal de lealtad y revisa las recompensas que puedes canjear con tus puntos.";

export const mensajeParaClienteEnRiesgo = (nombre: string, diasSinActividad: number, oferta: OfertaSugerida | null) =>
  `Hola ${primerNombre(nombre)}, hace ${diasSinActividad} días que no te vemos en la tienda y te extrañamos. ${invitacion(oferta)} ¡Te esperamos!`;

export const mensajeDeCumpleanos = (nombre: string, oferta: OfertaSugerida | null) =>
  `¡Feliz cumpleaños, ${primerNombre(nombre)}! Queremos celebrarlo contigo. ${invitacion(oferta)} ¡Que lo disfrutes!`;

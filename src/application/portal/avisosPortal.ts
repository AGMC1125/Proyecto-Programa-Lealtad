import { obtenerSql } from "@/infrastructure/db/conexion";
import { contarNoLeidas, listarNotificaciones, marcarTodasComoLeidas } from "@/infrastructure/db/repositorios/notificaciones";

const LIMITE_AVISOS = 50;

export const avisosDelCliente = (clienteId: number) => listarNotificaciones(obtenerSql(), clienteId, LIMITE_AVISOS);
export const cantidadSinLeer = (clienteId: number) => contarNoLeidas(obtenerSql(), clienteId);
export const marcarAvisosComoLeidos = (clienteId: number) => marcarTodasComoLeidas(obtenerSql(), clienteId);

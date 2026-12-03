import { obtenerSql } from "@/infrastructure/db/conexion";
import { listarAuditoria } from "@/infrastructure/db/repositorios/auditoria";

export const EVENTOS_A_MOSTRAR = 200;

export const eventosRecientes = () => listarAuditoria(obtenerSql(), EVENTOS_A_MOSTRAR);

import type { OfertaSugerida } from "@/domain/mensajes";
import { obtenerSql } from "@/infrastructure/db/conexion";
import { descuentoMasAccesible } from "@/infrastructure/db/repositorios/recompensasAdmin";

export const ofertaSugerida = (): Promise<OfertaSugerida | null> => descuentoMasAccesible(obtenerSql());

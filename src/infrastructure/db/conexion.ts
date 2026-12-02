import postgres from "postgres";

type Sql = ReturnType<typeof postgres>;

const globalConexion = globalThis as unknown as { sqlLealtad?: Sql };

// Una sola conexión por instancia; prepare:false es obligatorio con el pooler de transacciones de Supabase.
export function obtenerSql(): Sql {
  if (!globalConexion.sqlLealtad) {
    const url = process.env.DATABASE_URL;
    if (!url) throw new Error("Falta DATABASE_URL en las variables de entorno");
    globalConexion.sqlLealtad = postgres(url, {
      prepare: false,
      max: 3,
      idle_timeout: 20,
      // Los id bigint llegan como número y no como texto.
      types: { bigint: { to: 20, from: [20], serialize: (valor: number) => String(valor), parse: (valor: string) => Number(valor) } },
    });
  }
  return globalConexion.sqlLealtad;
}

// Acepta la conexión normal o la de una transacción, para que los repositorios sirvan en ambos casos.
export type Ejecutor = Sql | postgres.TransactionSql;
export type { Sql };

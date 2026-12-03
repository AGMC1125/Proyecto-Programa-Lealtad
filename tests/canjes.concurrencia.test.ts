import { afterAll, beforeAll, describe, expect, it } from "vitest";

// Next ignora .env.local cuando NODE_ENV es test, por eso se lee el archivo directamente.
try {
  process.loadEnvFile(".env.local");
} catch {
  // Sin .env.local la prueba se omite.
}

// Escribe en la base real de TEST_DATABASE_URL: úsala solo con una base de pruebas o con la de desarrollo. Los datos se limpian al terminar.
const ID_BASE = 9_000_000;
const URL_PRUEBAS = process.env.TEST_DATABASE_URL;

// Cada transacción hace varias consultas a una base remota; los canjes sobre la misma recompensa se atienden uno tras otro.
describe.skipIf(!URL_PRUEBAS)("canjes simultáneos", { timeout: 60_000 }, () => {
  let sql: Awaited<ReturnType<typeof importarSql>>;
  let canjearRecompensa: typeof import("@/application/canjes/canjear").canjearRecompensa;

  async function importarSql() {
    process.env.DATABASE_URL = URL_PRUEBAS;
    return (await import("@/infrastructure/db/conexion")).obtenerSql();
  }

  async function limpiar() {
    await sql`delete from cupones where canje_id in (select id from canjes where cliente_id >= ${ID_BASE})`;
    await sql`delete from canjes where cliente_id >= ${ID_BASE}`;
    await sql`delete from movimientos_puntos where cliente_id >= ${ID_BASE}`;
    await sql`delete from notificaciones where cliente_id >= ${ID_BASE}`;
    await sql`delete from auditoria where actor like ${`cliente:${ID_BASE / 1_000_000}%`}`;
    await sql`delete from fidelizacion_clientes where cliente_id >= ${ID_BASE}`;
    await sql`delete from clientes where id >= ${ID_BASE}`;
    await sql`delete from recompensas where nombre like 'PRUEBA-CONCURRENCIA%'`;
  }

  async function crearCliente(offset: number, puntos: number) {
    const id = ID_BASE + offset;
    await sql`insert into clientes (id, nombre) values (${id}, 'Cliente de prueba')`;
    await sql`insert into fidelizacion_clientes (cliente_id, puntos_ganados, gasto_12m, nivel, en_riesgo)
              values (${id}, ${puntos}, 0, 'Bronce', false)`;
    await sql`insert into movimientos_puntos (cliente_id, fecha, tipo, referencia, puntos)
              values (${id}, '2026-04-01', 'pago', ${`prueba-${id}`}, ${puntos})`;
    return id;
  }

  async function crearRecompensa(nombre: string, puntos: number, stock: number) {
    const [fila] = await sql<{ id: number }[]>`
      insert into recompensas (tipo, nombre, puntos, stock) values ('producto', ${nombre}, ${puntos}, ${stock}) returning id`;
    return fila.id;
  }

  beforeAll(async () => {
    sql = await importarSql();
    ({ canjearRecompensa } = await import("@/application/canjes/canjear"));
    await limpiar();
  });

  afterAll(async () => {
    await limpiar();
    await sql.end();
  });

  it("con una sola unidad y varios clientes, solo uno la obtiene", async () => {
    const recompensaId = await crearRecompensa("PRUEBA-CONCURRENCIA-STOCK", 100, 1);
    const clientes = await Promise.all([1, 2, 3, 4, 5].map((n) => crearCliente(n, 1000)));

    const resultados = await Promise.allSettled(clientes.map((id) => canjearRecompensa(id, recompensaId)));

    expect(resultados.filter((r) => r.status === "fulfilled")).toHaveLength(1);
    expect(resultados.filter((r) => r.status === "rejected")).toHaveLength(4);
    const [{ stock }] = await sql<{ stock: number }[]>`select stock from recompensas where id = ${recompensaId}`;
    expect(stock).toBe(0);
    const [{ total }] = await sql<{ total: number }[]>`select count(*)::int as total from canjes where recompensa_id = ${recompensaId}`;
    expect(total).toBe(1);
  });

  it("con saldo para un solo canje, un cliente no puede gastar dos veces los mismos puntos", async () => {
    const recompensaId = await crearRecompensa("PRUEBA-CONCURRENCIA-SALDO", 100, 10);
    const clienteId = await crearCliente(10, 100);

    const resultados = await Promise.allSettled(Array.from({ length: 5 }, () => canjearRecompensa(clienteId, recompensaId)));

    expect(resultados.filter((r) => r.status === "fulfilled")).toHaveLength(1);
    const [{ saldo }] = await sql<{ saldo: number }[]>`
      select sum(puntos)::int as saldo from movimientos_puntos where cliente_id = ${clienteId}`;
    expect(saldo).toBe(0);
    const [{ stock }] = await sql<{ stock: number }[]>`select stock from recompensas where id = ${recompensaId}`;
    expect(stock).toBe(9);
  });
});

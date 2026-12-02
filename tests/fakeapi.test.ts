import { afterEach, describe, expect, it, vi } from "vitest";
import { ClienteFakeapi } from "../src/infrastructure/fakeapi/clienteFakeapi";
import { normalizarPagos, normalizarPedidos, normalizarUsuarios } from "../src/infrastructure/fakeapi/normalizar";

const pagina = (data: unknown[], hayMas: boolean) =>
  new Response(JSON.stringify({ data, meta: { total: 0, page: 1, per_page: 100, total_pages: 1, has_more: hayMas } }), { status: 200 });

afterEach(() => vi.unstubAllGlobals());

describe("cliente de fakeapi.dev", () => {
  it("recorre todas las páginas y cuenta las peticiones", async () => {
    const fetchFalso = vi.fn().mockResolvedValueOnce(pagina([{ id: 1 }], true)).mockResolvedValueOnce(pagina([{ id: 2 }], false));
    vi.stubGlobal("fetch", fetchFalso);

    const cliente = new ClienteFakeapi("https://fuente.test", "clave");
    expect(await cliente.obtenerTodos("users")).toEqual([{ id: 1 }, { id: 2 }]);
    expect(cliente.totalPeticiones).toBe(2);
    expect(fetchFalso.mock.calls[0][0]).toContain("per_page=100&page=1");
  });

  it("reintenta cuando la fuente responde 500", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValueOnce(new Response("", { status: 500 })).mockResolvedValueOnce(pagina([{ id: 1 }], false)));
    const cliente = new ClienteFakeapi("https://fuente.test", "clave");
    expect(await cliente.obtenerTodos("orders")).toHaveLength(1);
    expect(cliente.totalPeticiones).toBe(2);
  });

  it("espera y reintenta tras un 429", async () => {
    const limite = new Response("", { status: 429, headers: { "Retry-After": "1" } });
    vi.stubGlobal("fetch", vi.fn().mockResolvedValueOnce(limite).mockResolvedValueOnce(pagina([{ id: 1 }], false)));
    const cliente = new ClienteFakeapi("https://fuente.test", "clave");
    expect(await cliente.obtenerTodos("payments")).toHaveLength(1);
  });

  it("no reintenta un error de credenciales (401)", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response("", { status: 401 })));
    const cliente = new ClienteFakeapi("https://fuente.test", "mala");
    await expect(cliente.obtenerTodos("users")).rejects.toThrow("401");
    expect(cliente.totalPeticiones).toBe(1);
  });
});

describe("normalización de datos de la fuente", () => {
  const clientes = new Set([10]);

  it("convierte tipos mezclados y descarta registros que no cuadran", () => {
    const { validos, inconsistencias } = normalizarPagos(
      [
        { id: 1, user: { id: 10 }, amount: "250.50", currency: "usd", status: "SUCCEEDED", created_at: "2026-03-01T10:00:00+00:00", paid_at: null, metadata: { order_id: 5 } },
        { id: 2, user: { id: 99 }, amount: 10, currency: "USD", status: "succeeded", created_at: "2026-03-01T10:00:00+00:00" },
        { id: 3, user: { id: 10 }, amount: "abc", currency: "USD", status: "succeeded", created_at: "2026-03-01T10:00:00+00:00" },
        { id: 1, user: { id: 10 }, amount: 5, currency: "USD", status: "succeeded", created_at: "2026-03-01T10:00:00+00:00" },
      ],
      clientes,
      new Set([5]),
    );
    expect(validos).toHaveLength(1);
    expect(validos[0]).toMatchObject({ monto: 250.5, moneda: "USD", estado: "succeeded", pagadoEn: null, pedidoId: 5 });
    expect(inconsistencias.map((i) => i.motivo)).toEqual([
      "el cliente no existe en /users",
      "faltan datos obligatorios o el monto no es válido",
      "pago repetido en la fuente",
    ]);
  });

  it("registra pagos con moneda no soportada o con pedido inexistente, sin descartarlos", () => {
    const { validos, inconsistencias } = normalizarPagos(
      [{ id: 1, user: { id: 10 }, amount: 5, currency: "MXN", status: "succeeded", created_at: "2026-03-01T10:00:00+00:00", metadata: { order_id: 77 } }],
      clientes,
      new Set(),
    );
    expect(validos).toHaveLength(1);
    expect(inconsistencias).toHaveLength(2);
  });

  it("normaliza clientes y pedidos", () => {
    expect(normalizarUsuarios([{ id: "10", name: " Ana ", dob: "1990-05-03T00:00:00.000000Z" }, { id: "x" }]).validos[0]).toMatchObject({ id: 10, nombre: "Ana" });
    const pedidos = normalizarPedidos([{ id: 1, user: { id: 10 }, status: "Delivered", payment_status: "paid", total: "91.55", created_at: "2026-04-17T08:21:40+00:00" }], clientes);
    expect(pedidos.validos[0]).toMatchObject({ estado: "delivered", total: 91.55 });
  });
});

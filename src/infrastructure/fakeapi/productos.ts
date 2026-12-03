import type { ProductoCatalogo } from "@/domain/productoRecompensa";

const esTexto = (valor: unknown): valor is string => typeof valor === "string" && valor.trim() !== "";

// La fuente mezcla tipos de dato: un producto sin id, nombre o precio válido se descarta.
export function normalizarProducto(registro: unknown): ProductoCatalogo | null {
  if (typeof registro !== "object" || registro === null) return null;
  const r = registro as Record<string, unknown>;
  const precio = Number(r.price);
  if (typeof r.id !== "number" || !Number.isInteger(r.id) || !esTexto(r.title) || !Number.isFinite(precio) || precio <= 0) return null;
  const stock = Number(r.stock);
  const categoria = (r.category as { name?: unknown } | null)?.name;
  return {
    id: r.id,
    titulo: r.title,
    descripcion: esTexto(r.description) ? r.description : null,
    precio,
    stock: Number.isFinite(stock) && stock > 0 ? Math.floor(stock) : 0,
    fotoUrl: esTexto(r.thumbnail) ? r.thumbnail : null,
    categoria: esTexto(categoria) ? categoria : null,
  };
}

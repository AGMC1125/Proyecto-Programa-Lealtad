import { recompensaDesdeProducto, type ProductoCatalogo } from "@/domain/productoRecompensa";
import { obtenerSql } from "@/infrastructure/db/conexion";
import { registrarAuditoria } from "@/infrastructure/db/repositorios/auditoria";
import { insertarRecompensaImportada, productosYaImportados } from "@/infrastructure/db/repositorios/recompensasAdmin";
import { crearClienteFakeapi } from "@/infrastructure/fakeapi/clienteFakeapi";
import { normalizarProducto } from "@/infrastructure/fakeapi/productos";
import { copiarFotoDesdeUrl } from "@/infrastructure/storage/fotos";
import { conflicto, ErrorHttp, noEncontrado } from "@/lib/errores";

export const PRODUCTOS_POR_PAGINA = 12;

export async function consultarProductosFuente(pagina: number) {
  const respuesta = await crearClienteFakeapi().obtenerPagina<unknown>("products", pagina, PRODUCTOS_POR_PAGINA);
  const productos = respuesta.data.map(normalizarProducto).filter((p): p is ProductoCatalogo => p !== null);
  const importados = await productosYaImportados(obtenerSql(), productos.map((p) => p.id));
  return { productos, importados, total: respuesta.meta.total, paginas: respuesta.meta.total_pages };
}

export async function importarProducto(productoId: number, actor: string): Promise<{ id: number }> {
  let registro: unknown;
  try {
    registro = await crearClienteFakeapi().obtenerProducto(productoId);
  } catch {
    throw new ErrorHttp(502, "No se pudo consultar la fuente de productos. Inténtalo de nuevo en unos minutos.");
  }
  const producto = normalizarProducto(registro);
  if (!producto) throw noEncontrado("El producto no existe o no tiene datos válidos en la fuente");

  const fotoUrl = producto.fotoUrl ? await copiarFotoDesdeUrl(producto.fotoUrl) : null;
  const sql = obtenerSql();
  const id = await insertarRecompensaImportada(sql, { ...recompensaDesdeProducto(producto), fotoUrl }, producto.id);
  if (id === null) throw conflicto("Este producto ya fue importado al catálogo");
  await registrarAuditoria(sql, actor, "recompensa_importada", `${producto.titulo} (#${id})`);
  return { id };
}

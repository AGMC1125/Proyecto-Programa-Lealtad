import { esReporte, generarReporte } from "@/application/clientes/reportes";
import { noEncontrado } from "@/lib/errores";
import { responder } from "@/lib/http";
import { exigirPermiso } from "@/lib/sesion";

export async function GET(_request: Request, contexto: { params: Promise<{ nombre: string }> }) {
  return responder(async () => {
    await exigirPermiso("exportar_reportes");
    const { nombre } = await contexto.params;
    if (!esReporte(nombre)) throw noEncontrado("Reporte no encontrado");
    const csv = await generarReporte(nombre);
    return new Response(csv, {
      headers: { "Content-Type": "text/csv; charset=utf-8", "Content-Disposition": `attachment; filename="${nombre}.csv"` },
    });
  });
}

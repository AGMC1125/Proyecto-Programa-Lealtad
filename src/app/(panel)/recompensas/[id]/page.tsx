import { notFound } from "next/navigation";
import { consultarRecompensa } from "@/application/recompensas/gestionRecompensas";
import { EncabezadoPagina } from "@/components/panel/EncabezadoPagina";
import { SinPermiso } from "@/components/panel/SinPermiso";
import { FormularioRecompensa } from "@/components/recompensas/FormularioRecompensa";
import { Tarjeta } from "@/components/ui/Tarjeta";
import { ErrorHttp } from "@/lib/errores";
import { requerirUsuario, tienePermiso } from "@/lib/paginas";

export default async function PaginaEditarRecompensa({ params }: { params: Promise<{ id: string }> }) {
  const usuario = await requerirUsuario();
  if (!tienePermiso(usuario, "gestionar_recompensas")) return <SinPermiso />;

  const id = Number((await params).id);
  if (!Number.isInteger(id) || id <= 0) notFound();
  const r = await consultarRecompensa(id).catch((error) => {
    if (error instanceof ErrorHttp && error.estado === 404) notFound();
    throw error;
  });

  return (
    <>
      <EncabezadoPagina titulo="Editar recompensa" descripcion={r.nombre} />
      <Tarjeta className="max-w-2xl p-6">
        <FormularioRecompensa
          id={r.id}
          inicial={{
            tipo: r.tipo, nombre: r.nombre, descripcion: r.descripcion, fotoUrl: r.foto_url, puntos: r.puntos, stock: r.stock,
            nivelMinimo: r.nivel_minimo, limitePorCliente: r.limite_por_cliente, activo: r.activo, descuentoTipo: r.descuento_tipo,
            descuentoValor: r.descuento_valor === null ? null : Number(r.descuento_valor),
            compraMinima: r.compra_minima === null ? null : Number(r.compra_minima), vigenciaDias: r.vigencia_dias,
          }}
        />
      </Tarjeta>
    </>
  );
}

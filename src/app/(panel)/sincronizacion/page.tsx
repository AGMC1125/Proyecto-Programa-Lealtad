import { datosDeSincronizacion } from "@/application/sincronizacion/gestionSincronizacion";
import { EncabezadoPagina } from "@/components/panel/EncabezadoPagina";
import { SinPermiso } from "@/components/panel/SinPermiso";
import { BotonSincronizar } from "@/components/sincronizacion/BotonSincronizar";
import { TablaCorridas } from "@/components/sincronizacion/TablaCorridas";
import { TablaInconsistencias } from "@/components/sincronizacion/TablaInconsistencias";
import { EncabezadoTarjeta, Tarjeta } from "@/components/ui/Tarjeta";
import { formatoNumero } from "@/lib/formato";
import { requerirUsuario, tienePermiso } from "@/lib/paginas";

export default async function PaginaSincronizacion() {
  const usuario = await requerirUsuario();
  if (!tienePermiso(usuario, "ejecutar_sincronizacion")) return <SinPermiso />;
  const { corridas, resumen, inconsistencias, totalInconsistencias } = await datosDeSincronizacion();

  return (
    <>
      <EncabezadoPagina
        titulo="Sincronización"
        descripcion="Los datos se descargan de la fuente una vez al día de forma automática. También puedes lanzarla manualmente."
        accion={<BotonSincronizar />}
      />
      <div className="space-y-6">
        <Tarjeta className="overflow-hidden">
          <EncabezadoTarjeta titulo="Historial de corridas" descripcion="Las 20 más recientes" />
          <TablaCorridas corridas={corridas} />
        </Tarjeta>
        <Tarjeta className="overflow-hidden">
          <EncabezadoTarjeta titulo="Datos inconsistentes de la fuente" descripcion={`${formatoNumero(totalInconsistencias)} casos detectados en la última sincronización`} />
          <TablaInconsistencias resumen={resumen} detalle={inconsistencias} />
        </Tarjeta>
      </div>
    </>
  );
}

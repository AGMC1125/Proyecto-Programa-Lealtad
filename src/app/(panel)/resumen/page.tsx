import { Award, Cake, TriangleAlert, Users } from "lucide-react";
import { obtenerResumen } from "@/application/panel/obtenerResumen";
import { EncabezadoPagina } from "@/components/panel/EncabezadoPagina";
import { SinPermiso } from "@/components/panel/SinPermiso";
import { DistribucionNiveles } from "@/components/resumen/DistribucionNiveles";
import { TablaTopClientes } from "@/components/resumen/TablaTopClientes";
import { Metrica } from "@/components/ui/Metrica";
import { formatoFecha, formatoFechaHora, formatoNumero } from "@/lib/formato";
import { requerirUsuario, tienePermiso } from "@/lib/paginas";

export default async function PaginaResumen() {
  const usuario = await requerirUsuario();
  if (!tienePermiso(usuario, "ver_resumen")) return <SinPermiso />;

  const resumen = await obtenerResumen();
  const sincronizacion = resumen.ultimaSincronizacion ? `Última sincronización: ${formatoFechaHora(resumen.ultimaSincronizacion)}` : "Aún no hay sincronizaciones";

  return (
    <>
      <EncabezadoPagina titulo="Resumen" descripcion={`Cálculos al ${formatoFecha(resumen.fechaCorte)} · ${sincronizacion}`} />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Metrica titulo="Clientes" valor={formatoNumero(resumen.totales.clientes)} icono={Users} detalle="Registrados en el programa" />
        <Metrica titulo="Puntos ganados" valor={formatoNumero(resumen.totales.puntos)} icono={Award} detalle="Suma de todos los clientes" />
        <Metrica titulo="Clientes en riesgo" valor={formatoNumero(resumen.totales.en_riesgo)} icono={TriangleAlert} detalle="90 días o más sin actividad" />
        <Metrica titulo="Cumpleaños próximos" valor={formatoNumero(resumen.cumpleanosProximos)} icono={Cake} detalle="En los siguientes 7 días" />
      </div>
      <div className="mt-6 grid gap-6 xl:grid-cols-[1fr_2fr]">
        <DistribucionNiveles niveles={resumen.niveles} />
        <TablaTopClientes clientes={resumen.top} />
      </div>
    </>
  );
}

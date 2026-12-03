import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Award, Clock, Wallet } from "lucide-react";
import { detalleDeCliente } from "@/application/clientes/consultasClientes";
import { AccesoPortal } from "@/components/clientes/AccesoPortal";
import { TablaMovimientos } from "@/components/clientes/TablaMovimientos";
import { TablasMontos } from "@/components/clientes/TablasMontos";
import { SinPermiso } from "@/components/panel/SinPermiso";
import { Insignia } from "@/components/ui/Insignia";
import { InsigniaNivel } from "@/components/ui/InsigniaNivel";
import { Metrica } from "@/components/ui/Metrica";
import { ErrorHttp } from "@/lib/errores";
import { formatoMxn, formatoNumero } from "@/lib/formato";
import { requerirUsuario, tienePermiso } from "@/lib/paginas";

export default async function PaginaDetalleCliente({ params }: { params: Promise<{ id: string }> }) {
  const usuario = await requerirUsuario();
  if (!tienePermiso(usuario, "buscar_cliente")) return <SinPermiso />;

  const id = Number((await params).id);
  if (!Number.isInteger(id) || id <= 0) notFound();
  const verMontos = tienePermiso(usuario, "ver_montos");
  const datos = await detalleDeCliente(id, verMontos).catch((error) => {
    if (error instanceof ErrorHttp && error.estado === 404) notFound();
    throw error;
  });
  const { cliente } = datos;

  return (
    <div className="space-y-6">
      <div>
        <Link href="/clientes" className="mb-3 inline-flex items-center gap-1.5 text-sm text-texto-suave hover:text-texto">
          <ArrowLeft className="size-4" aria-hidden /> Clientes
        </Link>
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="text-2xl font-semibold tracking-tight text-texto">{cliente.nombre}</h1>
          <InsigniaNivel nivel={cliente.nivel} />
          {cliente.en_riesgo && <Insignia tono="peligro">En riesgo</Insignia>}
        </div>
        <p className="mt-1 text-sm text-texto-suave">
          #{cliente.id} · {cliente.correo} {cliente.telefono && `· ${cliente.telefono}`}
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Metrica titulo="Puntos disponibles" valor={formatoNumero(datos.puntosDisponibles)} icono={Award} detalle="Ganados menos canjeados" />
        <Metrica titulo="Puntos ganados" valor={formatoNumero(cliente.puntos_ganados)} icono={Award} detalle="Sin restar canjes" />
        {cliente.gasto_12m !== null && <Metrica titulo="Gasto 12 meses" valor={formatoMxn(cliente.gasto_12m)} icono={Wallet} detalle="Pagos exitosos en MXN" />}
        <Metrica
          titulo="Sin actividad"
          valor={cliente.dias_sin_actividad === null ? "—" : `${cliente.dias_sin_actividad} días`}
          icono={Clock}
          detalle={cliente.dias_sin_actividad === null ? "Nunca ha tenido pagos" : "Desde la fecha de corte"}
        />
      </div>

      {tienePermiso(usuario, "gestionar_acceso_portal") && <AccesoPortal clienteId={cliente.id} estado={cliente.estado_portal} />}
      <TablaMovimientos movimientos={datos.movimientos} />
      {datos.pedidos && datos.pagos && <TablasMontos pedidos={datos.pedidos} pagos={datos.pagos} />}
    </div>
  );
}

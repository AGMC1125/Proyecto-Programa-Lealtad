import { EVENTOS_A_MOSTRAR, eventosRecientes } from "@/application/auditoria/consultaAuditoria";
import { TablaAuditoria } from "@/components/auditoria/TablaAuditoria";
import { EncabezadoPagina } from "@/components/panel/EncabezadoPagina";
import { SinPermiso } from "@/components/panel/SinPermiso";
import { Tarjeta } from "@/components/ui/Tarjeta";
import { requerirUsuario, tienePermiso } from "@/lib/paginas";

export default async function PaginaAuditoria() {
  const usuario = await requerirUsuario();
  if (!tienePermiso(usuario, "gestionar_usuarios")) return <SinPermiso />;
  const eventos = await eventosRecientes();

  return (
    <>
      <EncabezadoPagina titulo="Auditoría" descripcion={`Los ${EVENTOS_A_MOSTRAR} eventos más recientes: inicios de sesión, sincronizaciones y cambios en usuarios, roles, tokens, recompensas y canjes.`} />
      <Tarjeta className="overflow-hidden">
        <TablaAuditoria eventos={eventos} />
      </Tarjeta>
    </>
  );
}

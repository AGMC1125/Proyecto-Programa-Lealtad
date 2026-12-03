import { consultarRoles } from "@/application/roles/gestionRoles";
import { consultarUsuarios } from "@/application/usuarios/gestionUsuarios";
import { EncabezadoPagina } from "@/components/panel/EncabezadoPagina";
import { SinPermiso } from "@/components/panel/SinPermiso";
import { EncabezadoTarjeta, Tarjeta } from "@/components/ui/Tarjeta";
import { FormularioUsuario } from "@/components/usuarios/FormularioUsuario";
import { TablaUsuarios } from "@/components/usuarios/TablaUsuarios";
import { requerirUsuario, tienePermiso } from "@/lib/paginas";

export default async function PaginaUsuarios() {
  const usuario = await requerirUsuario();
  if (!tienePermiso(usuario, "gestionar_usuarios")) return <SinPermiso />;
  const [usuarios, roles] = await Promise.all([consultarUsuarios(), consultarRoles()]);

  return (
    <>
      <EncabezadoPagina titulo="Usuarios" descripcion="Personal que entra al panel. Siempre debe quedar al menos un administrador activo." />
      <div className="space-y-6">
        <Tarjeta>
          <EncabezadoTarjeta titulo="Nuevo usuario" />
          <FormularioUsuario roles={roles} />
        </Tarjeta>
        <Tarjeta className="overflow-hidden">
          <TablaUsuarios usuarios={usuarios} roles={roles} />
        </Tarjeta>
      </div>
    </>
  );
}

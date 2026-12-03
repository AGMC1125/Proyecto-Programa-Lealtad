import { consultarRoles } from "@/application/roles/gestionRoles";
import { EncabezadoPagina } from "@/components/panel/EncabezadoPagina";
import { SinPermiso } from "@/components/panel/SinPermiso";
import { FormularioRol } from "@/components/roles/FormularioRol";
import { TarjetaRol } from "@/components/roles/TarjetaRol";
import { EncabezadoTarjeta, Tarjeta } from "@/components/ui/Tarjeta";
import { requerirUsuario, tienePermiso } from "@/lib/paginas";

export default async function PaginaRoles() {
  const usuario = await requerirUsuario();
  if (!tienePermiso(usuario, "gestionar_roles")) return <SinPermiso />;
  const roles = await consultarRoles();

  return (
    <>
      <EncabezadoPagina titulo="Roles y permisos" descripcion="Cada rol decide qué pantallas y acciones tiene un usuario. Despliega un rol para editarlo." />
      <div className="space-y-6">
        <Tarjeta>
          <EncabezadoTarjeta titulo="Nuevo rol" />
          <FormularioRol />
        </Tarjeta>
        <div className="space-y-3">
          {roles.map((rol) => (
            <TarjetaRol key={rol.id} rol={rol} />
          ))}
        </div>
      </div>
    </>
  );
}

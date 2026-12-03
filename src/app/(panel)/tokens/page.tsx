import { consultarTokens } from "@/application/tokens/tokensApi";
import { EncabezadoPagina } from "@/components/panel/EncabezadoPagina";
import { SinPermiso } from "@/components/panel/SinPermiso";
import { FormularioToken } from "@/components/tokens/FormularioToken";
import { TablaTokens } from "@/components/tokens/TablaTokens";
import { EncabezadoTarjeta, Tarjeta } from "@/components/ui/Tarjeta";
import { requerirUsuario, tienePermiso } from "@/lib/paginas";

export default async function PaginaTokens() {
  const usuario = await requerirUsuario();
  if (!tienePermiso(usuario, "gestionar_tokens")) return <SinPermiso />;
  const tokens = await consultarTokens();

  return (
    <>
      <EncabezadoPagina titulo="Tokens de API" descripcion="Credenciales para que otros sistemas consulten los endpoints de validación." />
      <div className="space-y-6">
        <Tarjeta>
          <EncabezadoTarjeta titulo="Nuevo token" />
          <FormularioToken />
        </Tarjeta>
        <Tarjeta className="overflow-hidden">
          <TablaTokens tokens={tokens} />
        </Tarjeta>
      </div>
    </>
  );
}

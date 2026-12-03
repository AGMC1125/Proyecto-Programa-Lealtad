import { Suspense } from "react";
import { FormularioCambioPassword } from "@/components/portal/FormularioCambioPassword";
import { Logo } from "@/components/ui/Logo";
import { Tarjeta } from "@/components/ui/Tarjeta";
import { requerirClienteConPasswordTemporal } from "@/lib/paginasCliente";

async function ExigirPasswordTemporal() {
  await requerirClienteConPasswordTemporal();
  return null;
}

export default function PaginaCambiarPassword() {
  return (
    <main className="grid min-h-screen place-items-center px-4 py-12">
      <Suspense>
        <ExigirPasswordTemporal />
      </Suspense>
      <div className="w-full max-w-sm">
        <div className="mb-8 flex justify-center">
          <Logo />
        </div>
        <Tarjeta className="p-6">
          <h1 className="text-xl font-semibold tracking-tight text-texto">Crea tu contraseña</h1>
          <p className="mb-6 mt-1.5 text-sm text-texto-suave">Entraste con una contraseña temporal. Elige una nueva para continuar.</p>
          <FormularioCambioPassword />
        </Tarjeta>
      </div>
    </main>
  );
}

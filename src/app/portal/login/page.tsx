import { Suspense } from "react";
import { redirect } from "next/navigation";
import { FormularioLogin } from "@/components/auth/FormularioLogin";
import { PanelMarca } from "@/components/auth/PanelMarca";
import { Logo } from "@/components/ui/Logo";
import { clienteDePagina } from "@/lib/paginasCliente";

async function RedirigirSiHaySesion() {
  if (await clienteDePagina()) redirect("/portal");
  return null;
}

export default function PaginaLoginPortal() {
  return (
    <main className="grid min-h-screen lg:grid-cols-2">
      <Suspense>
        <RedirigirSiHaySesion />
      </Suspense>
      <PanelMarca />
      <section className="flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-sm">
          <div className="mb-10 lg:hidden">
            <Logo />
          </div>
          <h1 className="text-2xl font-semibold tracking-tight text-texto">Portal de clientes</h1>
          <p className="mb-8 mt-1.5 text-sm text-texto-suave">Consulta tus puntos y canjea recompensas.</p>
          <FormularioLogin destino="/portal" endpoint="/api/portal/login" />
        </div>
      </section>
    </main>
  );
}

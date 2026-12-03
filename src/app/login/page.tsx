import { Suspense } from "react";
import { redirect } from "next/navigation";
import { FormularioLogin } from "@/components/auth/FormularioLogin";
import { PanelMarca } from "@/components/auth/PanelMarca";
import { Logo } from "@/components/ui/Logo";
import { usuarioDePagina } from "@/lib/paginas";

async function RedirigirSiHaySesion() {
  if (await usuarioDePagina()) redirect("/resumen");
  return null;
}

export default function PaginaLogin() {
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
          <h1 className="text-2xl font-semibold tracking-tight text-texto">Bienvenido de nuevo</h1>
          <p className="mb-8 mt-1.5 text-sm text-texto-suave">Inicia sesión con tu cuenta del equipo para continuar.</p>
          <FormularioLogin />
        </div>
      </section>
    </main>
  );
}

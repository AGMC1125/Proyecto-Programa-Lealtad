import { Suspense } from "react";
import { redirect } from "next/navigation";
import { FormularioLogin } from "@/components/auth/FormularioLogin";
import { MarcoLogin } from "@/components/auth/MarcoLogin";
import { usuarioDePagina } from "@/lib/paginas";

async function RedirigirSiHaySesion() {
  if (await usuarioDePagina()) redirect("/resumen");
  return null;
}

export default function PaginaLogin() {
  return (
    <>
      <Suspense>
        <RedirigirSiHaySesion />
      </Suspense>
      <MarcoLogin
        variante="panel"
        titulo="Bienvenido de nuevo"
        descripcion="Inicia sesión con tu cuenta del equipo para continuar."
        pregunta="¿Eres cliente?"
        enlace={{ href: "/portal/login", texto: "Entra al portal de clientes" }}
      >
        <FormularioLogin />
      </MarcoLogin>
    </>
  );
}

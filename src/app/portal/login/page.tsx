import { Suspense } from "react";
import { redirect } from "next/navigation";
import { FormularioLogin } from "@/components/auth/FormularioLogin";
import { MarcoLogin } from "@/components/auth/MarcoLogin";
import { clienteDePagina } from "@/lib/paginasCliente";

async function RedirigirSiHaySesion() {
  if (await clienteDePagina()) redirect("/portal");
  return null;
}

export default function PaginaLoginPortal() {
  return (
    <>
      <Suspense>
        <RedirigirSiHaySesion />
      </Suspense>
      <MarcoLogin
        variante="portal"
        titulo="Tu portal de clientes"
        descripcion="Consulta tus puntos, tu nivel y canjea recompensas. Tu acceso te lo entrega el equipo de atención a clientes."
        pregunta="¿Eres parte del equipo?"
        enlace={{ href: "/login", texto: "Ingresa al panel interno" }}
      >
        <FormularioLogin destino="/portal" endpoint="/api/portal/login" acento="oro" />
      </MarcoLogin>
    </>
  );
}

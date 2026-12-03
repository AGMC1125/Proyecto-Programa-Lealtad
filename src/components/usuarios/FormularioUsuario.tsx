"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { Boton } from "@/components/ui/Boton";
import { CampoSelect } from "@/components/ui/CampoSelect";
import { CampoTexto } from "@/components/ui/CampoTexto";
import { pedirJson } from "@/lib/peticiones";

export function FormularioUsuario({ roles }: { roles: { id: number; nombre: string }[] }) {
  const router = useRouter();
  const [error, setError] = useState("");
  const [cargando, setCargando] = useState(false);

  async function crear(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    const formulario = evento.currentTarget;
    const datos = new FormData(formulario);
    setError("");
    setCargando(true);
    const resultado = await pedirJson("/api/usuarios", "POST", {
      nombre: datos.get("nombre"),
      correo: datos.get("correo"),
      password: datos.get("password"),
      rolId: Number(datos.get("rolId")),
    });
    setCargando(false);
    if (!resultado.ok) return setError(resultado.error);
    formulario.reset();
    router.refresh();
  }

  return (
    <form onSubmit={crear} className="space-y-4 p-5" noValidate>
      <div className="grid gap-4 sm:grid-cols-2">
        <CampoTexto name="nombre" etiqueta="Nombre" required />
        <CampoTexto name="correo" etiqueta="Correo" type="email" required />
        <CampoTexto name="password" etiqueta="Contraseña (mínimo 8 caracteres)" type="password" autoComplete="new-password" required />
        <CampoSelect name="rolId" etiqueta="Rol" opciones={roles.map((r) => ({ valor: String(r.id), texto: r.nombre }))} />
      </div>
      {error && (
        <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-sm text-peligro">
          {error}
        </p>
      )}
      <Boton type="submit" cargando={cargando}>
        Crear usuario
      </Boton>
    </form>
  );
}

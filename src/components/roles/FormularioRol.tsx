"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { Boton } from "@/components/ui/Boton";
import { CampoTexto } from "@/components/ui/CampoTexto";
import { pedirJson } from "@/lib/peticiones";
import { BotonEliminarRol } from "./BotonEliminarRol";
import { SelectorPermisos } from "./SelectorPermisos";

export interface RolEditable {
  id: number;
  nombre: string;
  permisos: string[];
  es_sistema: boolean;
  usuarios: number;
}

// Sin rol crea uno nuevo; con rol edita su nombre y permisos.
export function FormularioRol({ rol }: { rol?: RolEditable }) {
  const router = useRouter();
  const [nombre, setNombre] = useState(rol?.nombre ?? "");
  const [permisos, setPermisos] = useState<string[]>(rol?.permisos ?? []);
  const [error, setError] = useState("");
  const [guardado, setGuardado] = useState(false);
  const [cargando, setCargando] = useState(false);

  async function guardar(evento: FormEvent) {
    evento.preventDefault();
    setError("");
    setGuardado(false);
    setCargando(true);
    const resultado = rol
      ? await pedirJson(`/api/roles/${rol.id}`, "PATCH", { nombre, permisos })
      : await pedirJson("/api/roles", "POST", { nombre, permisos });
    setCargando(false);
    if (!resultado.ok) return setError(resultado.error);
    if (rol) setGuardado(true);
    else {
      setNombre("");
      setPermisos([]);
    }
    router.refresh();
  }

  return (
    <form onSubmit={guardar} className="space-y-4 p-5" noValidate>
      <CampoTexto name={`nombre-${rol?.id ?? "nuevo"}`} etiqueta="Nombre del rol" value={nombre} onChange={(e) => setNombre(e.target.value)} required />
      <SelectorPermisos seleccionados={permisos} alCambiar={setPermisos} />
      {error && (
        <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-sm text-peligro">
          {error}
        </p>
      )}
      {guardado && (
        <p role="status" className="text-sm text-exito">
          Cambios guardados
        </p>
      )}
      <div className="flex flex-wrap gap-3">
        <Boton type="submit" cargando={cargando}>
          {rol ? "Guardar cambios" : "Crear rol"}
        </Boton>
        {rol && !rol.es_sistema && rol.usuarios === 0 && <BotonEliminarRol rolId={rol.id} alError={setError} />}
      </div>
    </form>
  );
}

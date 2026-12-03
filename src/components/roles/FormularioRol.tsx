"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { Boton } from "@/components/ui/Boton";
import { CampoTexto } from "@/components/ui/CampoTexto";
import { useDialogos } from "@/components/ui/dialogos/useDialogos";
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
  const { avisar } = useDialogos();
  const [nombre, setNombre] = useState(rol?.nombre ?? "");
  const [permisos, setPermisos] = useState<string[]>(rol?.permisos ?? []);
  const [cargando, setCargando] = useState(false);

  async function guardar(evento: FormEvent) {
    evento.preventDefault();
    setCargando(true);
    const resultado = rol
      ? await pedirJson(`/api/roles/${rol.id}`, "PATCH", { nombre, permisos })
      : await pedirJson("/api/roles", "POST", { nombre, permisos });
    setCargando(false);
    if (!resultado.ok) return avisar({ tipo: "error", titulo: "No se pudo guardar el rol", mensaje: resultado.error });

    avisar({ tipo: "exito", titulo: rol ? "Cambios guardados" : "Rol creado" });
    if (!rol) {
      setNombre("");
      setPermisos([]);
    }
    router.refresh();
  }

  return (
    <form onSubmit={guardar} className="space-y-4 p-5" noValidate>
      <CampoTexto name={`nombre-${rol?.id ?? "nuevo"}`} etiqueta="Nombre del rol" value={nombre} onChange={(e) => setNombre(e.target.value)} required />
      <SelectorPermisos seleccionados={permisos} alCambiar={setPermisos} />
      <div className="flex flex-wrap gap-3">
        <Boton type="submit" cargando={cargando}>
          {rol ? "Guardar cambios" : "Crear rol"}
        </Boton>
        {rol && !rol.es_sistema && rol.usuarios === 0 && <BotonEliminarRol rolId={rol.id} />}
      </div>
    </form>
  );
}

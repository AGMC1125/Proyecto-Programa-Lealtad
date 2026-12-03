import { Lock } from "lucide-react";
import { Tarjeta } from "@/components/ui/Tarjeta";
import { EstadoVacio } from "@/components/ui/EstadoVacio";

export function SinPermiso() {
  return (
    <Tarjeta>
      <EstadoVacio icono={Lock} titulo="No tienes permiso para ver esta sección" descripcion="Pide a un administrador que revise los permisos de tu rol." />
    </Tarjeta>
  );
}

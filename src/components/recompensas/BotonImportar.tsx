"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Download } from "lucide-react";
import { Boton } from "@/components/ui/Boton";
import { useDialogos } from "@/components/ui/dialogos/useDialogos";
import { pedirJson } from "@/lib/peticiones";

export function BotonImportar({ productoId, nombre }: { productoId: number; nombre: string }) {
  const router = useRouter();
  const { avisar } = useDialogos();
  const [cargando, setCargando] = useState(false);

  async function importar() {
    setCargando(true);
    const resultado = await pedirJson("/api/recompensas/importar", "POST", { productoId });
    setCargando(false);
    if (!resultado.ok) return avisar({ tipo: "error", titulo: "No se pudo importar el producto", mensaje: resultado.error });
    avisar({ tipo: "exito", titulo: "Producto importado", mensaje: `«${nombre}» quedó como recompensa inactiva. Edítala y actívala para mostrarla a los clientes.`, segundos: 5 });
    router.refresh();
  }

  return (
    <Boton variante="secundario" tamano="sm" onClick={importar} cargando={cargando}>
      <Download className="size-3.5" aria-hidden />
      Importar
    </Boton>
  );
}

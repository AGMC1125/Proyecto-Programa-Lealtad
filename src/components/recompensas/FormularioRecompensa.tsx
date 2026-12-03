"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { Boton } from "@/components/ui/Boton";
import { CampoSelect } from "@/components/ui/CampoSelect";
import { CampoTexto } from "@/components/ui/CampoTexto";
import { CamposDescuento } from "./CamposDescuento";
import { SubidaFoto } from "./SubidaFoto";

export interface ValoresRecompensa {
  tipo: "producto" | "descuento";
  nombre: string;
  descripcion: string | null;
  fotoUrl: string | null;
  puntos: number | null;
  stock: number | null;
  nivelMinimo: string;
  limitePorCliente: number | null;
  activo: boolean;
  descuentoTipo: string | null;
  descuentoValor: number | null;
  compraMinima: number | null;
  vigenciaDias: number | null;
}

export const RECOMPENSA_VACIA: ValoresRecompensa = {
  tipo: "producto", nombre: "", descripcion: null, fotoUrl: null, puntos: null, stock: null, nivelMinimo: "Bronce",
  limitePorCliente: null, activo: true, descuentoTipo: null, descuentoValor: null, compraMinima: null, vigenciaDias: null,
};

// Un campo numérico vacío se envía como null.
const numero = (valor: FormDataEntryValue | null) => (valor === null || valor === "" ? null : Number(valor));

export function FormularioRecompensa({ inicial, id }: { inicial: ValoresRecompensa; id?: number }) {
  const router = useRouter();
  const [tipo, setTipo] = useState(inicial.tipo);
  const [fotoUrl, setFotoUrl] = useState(inicial.fotoUrl);
  const [error, setError] = useState("");
  const [cargando, setCargando] = useState(false);

  async function enviar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    const f = new FormData(evento.currentTarget);
    setError("");
    setCargando(true);
    const respuesta = await fetch(id ? `/api/recompensas/${id}` : "/api/recompensas", {
      method: id ? "PUT" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        tipo, fotoUrl, nombre: f.get("nombre"), descripcion: f.get("descripcion") || null, puntos: numero(f.get("puntos")),
        stock: numero(f.get("stock")), nivelMinimo: f.get("nivelMinimo"), limitePorCliente: numero(f.get("limitePorCliente")),
        activo: f.get("activo") === "on", descuentoTipo: tipo === "descuento" ? f.get("descuentoTipo") : null,
        descuentoValor: numero(f.get("descuentoValor")), compraMinima: numero(f.get("compraMinima")), vigenciaDias: numero(f.get("vigenciaDias")),
      }),
    });
    if (respuesta.ok) {
      router.replace("/recompensas");
      router.refresh();
      return;
    }
    const cuerpo = await respuesta.json().catch(() => null);
    setError(cuerpo?.error ?? "No se pudo guardar la recompensa");
    setCargando(false);
  }

  return (
    <form onSubmit={enviar} className="space-y-5" noValidate>
      <div className="grid gap-4 sm:grid-cols-2">
        <CampoSelect name="tipo" etiqueta="Tipo" value={tipo} onChange={(e) => setTipo(e.target.value as typeof tipo)}
          opciones={[{ valor: "producto", texto: "Producto" }, { valor: "descuento", texto: "Descuento (cupón)" }]} />
        <CampoTexto name="nombre" etiqueta="Nombre" defaultValue={inicial.nombre} required />
      </div>
      <div>
        <label htmlFor="descripcion" className="mb-1.5 block text-sm font-medium text-texto">Descripción</label>
        <textarea id="descripcion" name="descripcion" rows={3} defaultValue={inicial.descripcion ?? ""} maxLength={300}
          className="w-full rounded-lg border border-borde bg-superficie px-3 py-2 text-sm focus:border-marca-500 focus:outline-none focus:ring-2 focus:ring-marca-200" />
      </div>
      <SubidaFoto url={fotoUrl} alCambiar={setFotoUrl} />
      <div className="grid gap-4 sm:grid-cols-2">
        <CampoTexto name="puntos" etiqueta="Puntos requeridos" type="number" min="1" defaultValue={inicial.puntos ?? ""} required />
        <CampoTexto name="stock" etiqueta={tipo === "producto" ? "Stock" : "Stock (vacío = ilimitado)"} type="number" min="0" defaultValue={inicial.stock ?? ""} required={tipo === "producto"} />
        <CampoSelect name="nivelMinimo" etiqueta="Nivel mínimo" defaultValue={inicial.nivelMinimo}
          opciones={["Bronce", "Plata", "Oro"].map((n) => ({ valor: n, texto: n }))} />
        <CampoTexto name="limitePorCliente" etiqueta="Límite de canjes por cliente (opcional)" type="number" min="1" defaultValue={inicial.limitePorCliente ?? ""} />
      </div>
      {tipo === "descuento" && <CamposDescuento valores={inicial} />}
      <label className="flex items-center gap-2 text-sm text-texto">
        <input type="checkbox" name="activo" defaultChecked={inicial.activo} className="size-4 rounded border-borde accent-marca-600" />
        Activa (visible en el catálogo del portal)
      </label>
      <p role="alert" aria-live="polite" className={`rounded-lg bg-red-50 px-3 py-2 text-sm text-peligro ${error ? "" : "hidden"}`}>{error}</p>
      <div className="flex gap-3">
        <Boton type="submit" cargando={cargando}>{id ? "Guardar cambios" : "Crear recompensa"}</Boton>
        <Boton type="button" variante="secundario" onClick={() => router.push("/recompensas")}>Cancelar</Boton>
      </div>
    </form>
  );
}

import { CampoSelect } from "@/components/ui/CampoSelect";
import { CampoTexto } from "@/components/ui/CampoTexto";

interface Valores {
  descuentoTipo: string | null;
  descuentoValor: number | null;
  compraMinima: number | null;
  vigenciaDias: number | null;
}

export function CamposDescuento({ valores }: { valores: Valores }) {
  return (
    <div className="grid gap-4 rounded-xl border border-borde bg-fondo/50 p-4 sm:grid-cols-2">
      <CampoSelect
        name="descuentoTipo"
        etiqueta="Tipo de descuento"
        defaultValue={valores.descuentoTipo ?? "porcentaje"}
        opciones={[
          { valor: "porcentaje", texto: "Porcentaje (%)" },
          { valor: "monto_fijo", texto: "Monto fijo (MXN)" },
        ]}
      />
      <CampoTexto name="descuentoValor" etiqueta="Valor del descuento" type="number" step="0.01" min="0" defaultValue={valores.descuentoValor ?? ""} required />
      <CampoTexto name="compraMinima" etiqueta="Compra mínima en MXN (opcional)" type="number" step="0.01" min="0" defaultValue={valores.compraMinima ?? ""} />
      <CampoTexto name="vigenciaDias" etiqueta="Vigencia en días desde el canje" type="number" min="1" defaultValue={valores.vigenciaDias ?? ""} required />
    </div>
  );
}

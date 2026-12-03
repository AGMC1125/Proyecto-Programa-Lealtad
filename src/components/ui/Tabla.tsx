import type { HTMLAttributes, TdHTMLAttributes, ThHTMLAttributes } from "react";

export function Tabla({ className = "", ...resto }: HTMLAttributes<HTMLTableElement>) {
  return (
    <div className="overflow-x-auto">
      <table className={`w-full text-left text-sm ${className}`} {...resto} />
    </div>
  );
}

export function Th({ className = "", ...resto }: ThHTMLAttributes<HTMLTableCellElement>) {
  return <th scope="col" className={`whitespace-nowrap bg-fondo px-5 py-2.5 text-xs font-semibold uppercase tracking-wide text-texto-suave ${className}`} {...resto} />;
}

export function Td({ className = "", ...resto }: TdHTMLAttributes<HTMLTableCellElement>) {
  return <td className={`whitespace-nowrap border-t border-borde px-5 py-3 text-texto ${className}`} {...resto} />;
}

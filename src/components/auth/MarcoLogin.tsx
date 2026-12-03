import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { CSSProperties, ReactNode } from "react";
import { PanelMarca, type VarianteLogin } from "./PanelMarca";

interface Props {
  variante: VarianteLogin;
  titulo: string;
  descripcion: string;
  pregunta: string;
  enlace: { href: string; texto: string };
  children: ReactNode;
}

const retraso = (ms: number) => ({ "--retraso": `${ms}ms` }) as CSSProperties;

// La zona del formulario se encima sobre la ilustración con una esquina muy redondeada: así se forma la división curva.
export function MarcoLogin({ variante, titulo, descripcion, pregunta, enlace, children }: Props) {
  const portal = variante === "portal";
  return (
    <main className={`relative flex h-dvh flex-col overflow-hidden bg-marca-900 lg:grid ${portal ? "lg:grid-cols-[1fr_1.1fr]" : "lg:grid-cols-[1.1fr_1fr]"}`}>
      <div className={`h-[36dvh] shrink-0 lg:h-dvh ${portal ? "lg:order-2" : ""}`}>
        <PanelMarca variante={variante} />
      </div>
      <section
        className={`relative z-10 -mt-10 flex min-h-0 flex-1 flex-col overflow-y-auto rounded-t-[2.5rem] bg-fondo px-6 pb-6 pt-8 sm:px-12 lg:mt-0 lg:h-dvh lg:flex-none lg:rounded-t-none lg:px-16 ${
          portal ? "lg:order-1 lg:-mr-20 lg:rounded-r-[5rem]" : "lg:-ml-20 lg:rounded-l-[5rem]"
        }`}
      >
        <div className="mx-auto my-auto w-full max-w-sm">
          <div className="entrada" style={retraso(60)}>
            <h1 className="font-display text-3xl font-semibold tracking-tight text-texto">{titulo}</h1>
            <p className="mb-6 mt-2 text-sm text-texto-suave">{descripcion}</p>
          </div>
          <div className="entrada" style={retraso(160)}>
            {children}
          </div>
          <div className="entrada mt-6 border-t border-borde pt-5 text-sm text-texto-suave" style={retraso(260)}>
            {pregunta}{" "}
            <Link href={enlace.href} className="group inline-flex items-center gap-1 font-medium text-marca-700 hover:underline">
              {enlace.texto}
              <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

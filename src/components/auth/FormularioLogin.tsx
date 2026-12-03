"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { Eye, EyeOff, LockKeyhole, Mail } from "lucide-react";
import { Boton } from "@/components/ui/Boton";
import { CampoTexto } from "@/components/ui/CampoTexto";
import { useDialogos } from "@/components/ui/dialogos/useDialogos";
import { pedirJson } from "@/lib/peticiones";

const FORMATO_CORREO = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validar(correo: string, password: string) {
  const errores: { correo?: string; password?: string } = {};
  if (!correo) errores.correo = "Escribe tu correo electrónico";
  else if (!FORMATO_CORREO.test(correo)) errores.correo = "El correo no tiene un formato válido (por ejemplo: nombre@empresa.com)";
  if (!password) errores.password = "Escribe tu contraseña";
  return errores;
}

interface Props {
  destino?: string;
  endpoint?: string;
  acento?: "marca" | "oro";
}

export function FormularioLogin({ destino = "/resumen", endpoint = "/api/auth/login", acento = "marca" }: Props) {
  const router = useRouter();
  const { avisar } = useDialogos();
  const [verPassword, setVerPassword] = useState(false);
  const [errores, setErrores] = useState<{ correo?: string; password?: string }>({});
  const [cargando, setCargando] = useState(false);

  async function enviar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    const datos = new FormData(evento.currentTarget);
    const correo = String(datos.get("correo") ?? "").trim();
    const password = String(datos.get("password") ?? "");

    const camposInvalidos = validar(correo, password);
    setErrores(camposInvalidos);
    if (Object.keys(camposInvalidos).length > 0) return;

    setCargando(true);
    const resultado = await pedirJson(endpoint, "POST", { correo, password });
    if (resultado.ok) {
      router.replace(destino);
      router.refresh();
      return;
    }
    avisar({ tipo: "error", titulo: "No se pudo iniciar sesión", mensaje: resultado.error });
    setCargando(false);
  }

  return (
    <form onSubmit={enviar} className="space-y-5" noValidate>
      <CampoTexto name="correo" etiqueta="Correo electrónico" type="email" autoComplete="email" placeholder="nombre@empresa.com" icono={<Mail className="size-4" />} error={errores.correo} />
      <CampoTexto
        name="password"
        etiqueta="Contraseña"
        type={verPassword ? "text" : "password"}
        autoComplete="current-password"
        icono={<LockKeyhole className="size-4" />}
        error={errores.password}
        derecha={
          <button
            type="button"
            onClick={() => setVerPassword((visible) => !visible)}
            aria-label={verPassword ? "Ocultar contraseña" : "Mostrar contraseña"}
            className="rounded-md p-2 text-texto-suave hover:text-texto"
          >
            {verPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
          </button>
        }
      />
      <Boton type="submit" variante={acento === "oro" ? "oro" : "primario"} tamano="lg" className="w-full" cargando={cargando}>
        Iniciar sesión
      </Boton>
    </form>
  );
}

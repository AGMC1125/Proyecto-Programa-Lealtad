import { z } from "zod";

const TIPOS: Record<string, string> = {
  number: "un número",
  string: "un texto",
  boolean: "verdadero o falso",
  object: "un objeto",
  array: "una lista",
};

// Mensajes claros y en español para los errores de Zod cuyo esquema no trae texto propio.
z.config({
  customError: (issue) => {
    const campo = issue.path?.length ? `«${issue.path.join(".")}»` : null;

    switch (issue.code) {
      case "invalid_type":
        if (!campo) return "El cuerpo de la petición debe ser un objeto JSON";
        return issue.input === undefined || issue.input === null
          ? `Falta el campo ${campo}`
          : `El campo ${campo} debe ser ${TIPOS[issue.expected] ?? issue.expected}`;
      case "invalid_value":
        return `El campo ${campo ?? "indicado"} tiene un valor no permitido. Valores válidos: ${issue.values.join(", ")}`;
      case "too_small":
        return `El campo ${campo ?? "indicado"} es demasiado ${issue.origin === "string" || issue.origin === "array" ? "corto" : "pequeño"} (mínimo ${issue.minimum})`;
      case "too_big":
        return `El campo ${campo ?? "indicado"} es demasiado ${issue.origin === "string" || issue.origin === "array" ? "largo" : "grande"} (máximo ${issue.maximum})`;
      default:
        return undefined;
    }
  },
});

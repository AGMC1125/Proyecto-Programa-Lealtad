import { describe, expect, it } from "vitest";
import { z } from "zod";
import "@/lib/validacionEs";

const esquema = z.object({ puntos: z.number(), nivel: z.enum(["Bronce", "Plata"]), nombre: z.string().min(3), aviso: z.string().min(2, "Mensaje propio") });
const valido = { puntos: 1, nivel: "Bronce", nombre: "Ana", aviso: "ok" };
const primerMensaje = (cuerpo: unknown) => esquema.safeParse(cuerpo).error?.issues[0]?.message;

describe("mensajes de validación en español", () => {
  it("avisa del campo faltante y del tipo incorrecto sin jerga", () => {
    expect(primerMensaje({ ...valido, puntos: null })).toBe("Falta el campo «puntos»");
    expect(primerMensaje({ ...valido, puntos: "5" })).toBe("El campo «puntos» debe ser un número");
  });

  it("lista los valores permitidos y los límites de longitud", () => {
    expect(primerMensaje({ ...valido, nivel: "Oro" })).toContain("Valores válidos: Bronce, Plata");
    expect(primerMensaje({ ...valido, nombre: "A" })).toBe("El campo «nombre» es demasiado corto (mínimo 3)");
  });

  it("respeta el mensaje que escribió el esquema", () => {
    expect(primerMensaje({ ...valido, aviso: "a" })).toBe("Mensaje propio");
  });
});

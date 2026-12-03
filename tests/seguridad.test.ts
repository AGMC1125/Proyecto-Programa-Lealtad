import { describe, expect, it } from "vitest";
import { cifrarPassword, crearPasswordTemporal, crearToken, hashToken, verificarPassword } from "@/lib/seguridad";

describe("seguridad", () => {
  it("el hash de contraseña verifica la correcta y rechaza otra", async () => {
    const hash = await cifrarPassword("Clave-Segura-1");
    expect(hash).not.toContain("Clave-Segura-1");
    expect(await verificarPassword("Clave-Segura-1", hash)).toBe(true);
    expect(await verificarPassword("otra", hash)).toBe(false);
  });

  it("el hash de un token es estable y distinto del token", () => {
    const token = crearToken();
    expect(hashToken(token)).toBe(hashToken(token));
    expect(hashToken(token)).not.toBe(token);
    expect(hashToken(token)).toHaveLength(64);
  });

  it("los tokens y las contraseñas temporales no se repiten y no usan caracteres ambiguos", () => {
    expect(crearToken()).not.toBe(crearToken());
    const temporal = crearPasswordTemporal();
    expect(temporal).toHaveLength(12);
    expect(temporal).not.toMatch(/[0O1lI]/);
  });
});

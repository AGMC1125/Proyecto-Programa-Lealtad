import { describe, expect, it } from "vitest";
import { motivoPasswordInvalida } from "@/domain/password";

describe("contraseña definitiva del portal", () => {
  it("acepta una contraseña larga con letras y números", () => {
    expect(motivoPasswordInvalida("MiClave2026Segura", "Temporal12AB")).toBeNull();
  });

  it("rechaza contraseñas cortas, sin números, sin letras o iguales a la actual", () => {
    expect(motivoPasswordInvalida("Corta1", "x")).toMatch(/al menos 10/);
    expect(motivoPasswordInvalida("SoloLetrasLargas", "x")).toMatch(/letras y números/);
    expect(motivoPasswordInvalida("1234567890123", "x")).toMatch(/letras y números/);
    expect(motivoPasswordInvalida("Temporal12AB34", "Temporal12AB34")).toMatch(/distinta/);
  });
});

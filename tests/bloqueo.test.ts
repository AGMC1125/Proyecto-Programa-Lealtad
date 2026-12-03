import { describe, expect, it } from "vitest";
import { mensajeDeBloqueo } from "@/lib/bloqueo";

const ahora = new Date("2026-12-03T12:00:00Z");

describe("mensaje de bloqueo", () => {
  it("indica los segundos que faltan, redondeando hacia arriba", () => {
    expect(mensajeDeBloqueo(new Date("2026-12-03T12:00:29.200Z"), ahora)).toContain("30 segundos");
  });

  it("usa singular cuando falta un segundo y nunca muestra cero", () => {
    expect(mensajeDeBloqueo(new Date("2026-12-03T12:00:00.400Z"), ahora)).toContain("1 segundo.");
    expect(mensajeDeBloqueo(new Date("2026-12-03T11:59:00Z"), ahora)).toContain("1 segundo.");
  });
});

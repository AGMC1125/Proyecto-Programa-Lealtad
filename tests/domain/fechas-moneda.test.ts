import { describe, expect, it } from "vitest";
import { diasEntre, fechaLocalMexico, sumarDias } from "../../src/domain/fechas";
import { convertirAMxnCentavos } from "../../src/domain/moneda";

describe("fechas en hora de México (UTC-6 fijo)", () => {
  it("la medianoche local empieza a las 06:00 UTC", () => {
    expect(fechaLocalMexico("2026-05-01T05:59:59+00:00")).toBe("2026-04-30");
    expect(fechaLocalMexico("2026-05-01T06:00:00+00:00")).toBe("2026-05-01");
  });

  it("suma días y calcula diferencias", () => {
    expect(sumarDias("2026-04-30", -365)).toBe("2025-04-30");
    expect(diasEntre("2026-01-30", "2026-04-30")).toBe(90);
  });
});

describe("conversión a MXN", () => {
  it("convierte con el tipo de cambio fijo y redondea a centavos", () => {
    expect(convertirAMxnCentavos(2773.98, "EUR")).toBe(5_547_960);
    expect(convertirAMxnCentavos(10, "USD")).toBe(18_500);
  });

  it("ignora monedas que no están en la tabla", () => {
    expect(convertirAMxnCentavos(100, "MXN")).toBeNull();
    expect(convertirAMxnCentavos(100, "JPY")).toBeNull();
  });
});

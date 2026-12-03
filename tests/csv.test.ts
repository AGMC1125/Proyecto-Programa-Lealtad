import { describe, expect, it } from "vitest";
import { aCsv } from "@/domain/csv";

describe("exportación a CSV", () => {
  it("separa por comas, usa saltos de línea CRLF y empieza con BOM", () => {
    expect(aCsv(["id", "nombre"], [[1, "Ana"]])).toBe("﻿id,nombre\r\n1,Ana\r\n");
  });

  it("encierra entre comillas lo que tenga comas, comillas o saltos de línea", () => {
    const csv = aCsv(["nombre"], [['Pérez, Ana "la jefa"']]);
    expect(csv).toContain('"Pérez, Ana ""la jefa"""');
  });

  it("neutraliza textos que Excel interpretaría como fórmulas", () => {
    expect(aCsv(["nombre"], [["=SUMA(A1)"]])).toContain("'=SUMA(A1)");
    expect(aCsv(["puntos"], [[-5]])).toContain("-5");
  });
});

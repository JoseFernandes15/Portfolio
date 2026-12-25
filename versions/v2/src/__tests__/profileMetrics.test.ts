import { describe, expect, it } from "vitest";
import {
  calcularAnosCompletos,
  calcularExperiencia,
  calcularIdade,
  DATA_INICIO_EXPERIENCIA_ISO,
  DATA_NASCIMENTO_ISO,
  obterMetricasPerfil,
} from "../utils/profileMetrics";

describe("profileMetrics (fuso Europe/Lisbon)", () => {
  it("calcula idade 22 e experiência 4 em 2026-12-25", () => {
    const ref = new Date("2026-12-25T12:00:00Z");
    expect(calcularIdade(ref)).toBe(22);
    expect(calcularExperiencia(ref)).toBe(4);
    expect(obterMetricasPerfil(ref)).toEqual({
      idade: 22,
      experiencia: 4,
      anoAtual: 2026,
    });
  });

  it("respeita a fronteira de aniversário (15 de setembro) em hora de verão de Lisboa (WEST +01:00)", () => {
    // 2026-09-14T22:59:00Z corresponde a 23:59 de 14 de setembro em Lisboa
    const vesperaLisboa = new Date("2026-09-14T22:59:00Z");
    // 2026-09-14T23:05:00Z corresponde a 00:05 de 15 de setembro em Lisboa
    const diaAniversarioLisboa = new Date("2026-09-14T23:05:00Z");

    expect(calcularIdade(vesperaLisboa)).toBe(21);
    expect(calcularIdade(diaAniversarioLisboa)).toBe(22);
  });

  it("respeita a fronteira de início de experiência (1 de abril) em hora de verão de Lisboa", () => {
    // 2026-03-31T22:59:00Z corresponde a 23:59 de 31 de março em Lisboa
    const vesperaExperiencia = new Date("2026-03-31T22:59:00Z");
    // 2026-03-31T23:05:00Z corresponde a 00:05 de 1 de abril em Lisboa
    const aniversarioExperiencia = new Date("2026-03-31T23:05:00Z");

    expect(calcularExperiencia(vesperaExperiencia)).toBe(3);
    expect(calcularExperiencia(aniversarioExperiencia)).toBe(4);
  });

  it("nunca devolve valores negativos para datas anteriores ao início", () => {
    expect(
      calcularAnosCompletos(DATA_NASCIMENTO_ISO, new Date("2000-01-01T00:00:00Z")),
    ).toBe(0);
    expect(
      calcularAnosCompletos(
        DATA_INICIO_EXPERIENCIA_ISO,
        new Date("2021-12-31T12:00:00Z"),
      ),
    ).toBe(0);
  });
});

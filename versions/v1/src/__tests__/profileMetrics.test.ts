import { describe, expect, it } from "vitest";
import {
  DATA_INICIO_EXPERIENCIA_ISO,
  DATA_NASCIMENTO_ISO,
  calcularAnosCompletos,
  extrairDataLisboa,
  getProfileMetrics,
} from "../utils/profileMetrics";

describe("profileMetrics (fuso Europe/Lisbon)", () => {
  it("calcula corretamente idade e experiência em 2026-12-25", () => {
    const referencia = new Date("2026-12-25T12:00:00Z");
    const { idade, experienciaAnos } = getProfileMetrics(referencia);
    expect(idade).toBe(22);
    expect(experienciaAnos).toBe(4);
  });

  it("respeita a fronteira de aniversário em Lisboa (WEST/+01:00 em setembro)", () => {
    // 22:59 UTC em 14 de setembro = 23:59 em Lisboa (véspera)
    const vespera = new Date("2026-09-14T22:59:00Z");
    expect(extrairDataLisboa(vespera)).toEqual({ ano: 2026, mes: 9, dia: 14 });
    expect(calcularAnosCompletos(DATA_NASCIMENTO_ISO, vespera)).toBe(21);

    // 23:05 UTC em 14 de setembro = 00:05 de dia 15 em Lisboa (aniversário)
    const diaAniversario = new Date("2026-09-14T23:05:00Z");
    expect(extrairDataLisboa(diaAniversario)).toEqual({ ano: 2026, mes: 9, dia: 15 });
    expect(calcularAnosCompletos(DATA_NASCIMENTO_ISO, diaAniversario)).toBe(22);
  });

  it("respeita a fronteira do início de experiência (1 de abril em WEST/+01:00)", () => {
    // 22:59 UTC em 31 de março = 23:59 em Lisboa
    const vesperaExp = new Date("2026-03-31T22:59:00Z");
    expect(extrairDataLisboa(vesperaExp)).toEqual({ ano: 2026, mes: 3, dia: 31 });
    expect(calcularAnosCompletos(DATA_INICIO_EXPERIENCIA_ISO, vesperaExp)).toBe(3);

    // 23:05 UTC em 31 de março = 00:05 de 1 de abril em Lisboa
    const diaExp = new Date("2026-03-31T23:05:00Z");
    expect(extrairDataLisboa(diaExp)).toEqual({ ano: 2026, mes: 4, dia: 1 });
    expect(calcularAnosCompletos(DATA_INICIO_EXPERIENCIA_ISO, diaExp)).toBe(4);
  });

  it("nunca devolve valores negativos para datas anteriores ao início", () => {
    const anterior = new Date("2000-01-01T12:00:00Z");
    expect(calcularAnosCompletos(DATA_NASCIMENTO_ISO, anterior)).toBe(0);
    expect(calcularAnosCompletos(DATA_INICIO_EXPERIENCIA_ISO, anterior)).toBe(0);
  });
});

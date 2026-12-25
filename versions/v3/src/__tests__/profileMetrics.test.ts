import { describe, expect, it } from "vitest";
import {
  BIRTH_DATE_ISO,
  EXPERIENCE_START_ISO,
  calculateCompletedYears,
  getProfileMetrics,
} from "../utils/profileMetrics";

describe("profileMetrics (Europe/Lisbon)", () => {
  it("calcula 22 anos e 4 anos de experiência em 2026-12-25", () => {
    const ref = new Date("2026-12-25T12:00:00Z");
    const metrics = getProfileMetrics(ref);
    expect(metrics.age).toBe(22);
    expect(metrics.experienceYears).toBe(4);
  });

  it("mantém 21 anos às 23:59 em Lisboa na véspera do aniversário (2026-09-14T22:59:00Z)", () => {
    const eve = new Date("2026-09-14T22:59:00Z");
    expect(calculateCompletedYears(BIRTH_DATE_ISO, eve)).toBe(21);
  });

  it("atualiza para 22 anos às 00:05 de 15 de setembro em Lisboa (2026-09-14T23:05:00Z)", () => {
    const birthday = new Date("2026-09-14T23:05:00Z");
    expect(calculateCompletedYears(BIRTH_DATE_ISO, birthday)).toBe(22);
  });

  it("mantém 3 anos de experiência às 23:59 de 31 de março em Lisboa", () => {
    const eve = new Date("2026-03-31T22:59:00Z");
    expect(calculateCompletedYears(EXPERIENCE_START_ISO, eve)).toBe(3);
  });

  it("atualiza para 4 anos de experiência às 00:05 de 1 de abril em Lisboa", () => {
    const anniversary = new Date("2026-03-31T23:05:00Z");
    expect(calculateCompletedYears(EXPERIENCE_START_ISO, anniversary)).toBe(4);
  });
});

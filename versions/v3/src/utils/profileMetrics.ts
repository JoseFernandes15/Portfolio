export const BIRTH_DATE_ISO = "2004-09-15";
export const EXPERIENCE_START_ISO = "2022-04-01";
export const REFERENCE_TIMEZONE = "Europe/Lisbon";

export interface LisbonDateParts {
  year: number;
  month: number;
  day: number;
}

export interface ProfileMetrics {
  age: number;
  experienceYears: number;
}

export function extractLisbonDate(reference: Date = new Date()): LisbonDateParts {
  const formatter = new Intl.DateTimeFormat("en-CA", {
    timeZone: REFERENCE_TIMEZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  });
  const parts = formatter.formatToParts(reference);
  const year = Number(parts.find((p) => p.type === "year")?.value ?? "0");
  const month = Number(parts.find((p) => p.type === "month")?.value ?? "1");
  const day = Number(parts.find((p) => p.type === "day")?.value ?? "1");
  return { year, month, day };
}

export function calculateCompletedYears(
  startDateIso: string,
  reference: Date = new Date(),
): number {
  const [startYear = 0, startMonth = 1, startDay = 1] = startDateIso
    .split("-")
    .map(Number);
  const { year, month, day } = extractLisbonDate(reference);

  let years = year - startYear;
  if (month < startMonth || (month === startMonth && day < startDay)) {
    years -= 1;
  }
  return Math.max(0, years);
}

export function getProfileMetrics(reference: Date = new Date()): ProfileMetrics {
  return {
    age: calculateCompletedYears(BIRTH_DATE_ISO, reference),
    experienceYears: calculateCompletedYears(EXPERIENCE_START_ISO, reference),
  };
}

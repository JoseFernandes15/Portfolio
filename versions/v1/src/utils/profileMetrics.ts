/**
 * Cálculo determinístico de idade e anos de experiência no fuso Europe/Lisbon.
 * Datas reais documentadas em CONTENT.md e DECISIONS.md (nunca hardcoded).
 */

export const DATA_NASCIMENTO_ISO = "2004-09-15";
export const DATA_INICIO_EXPERIENCIA_ISO = "2022-04-01";
export const FUSO_REFERENCIA = "Europe/Lisbon";

export interface DataCalendario {
  ano: number;
  mes: number;
  dia: number;
}

export interface ProfileMetrics {
  idade: number;
  experienciaAnos: number;
}

export function extrairDataLisboa(referencia: Date = new Date()): DataCalendario {
  const formatador = new Intl.DateTimeFormat("en-CA", {
    timeZone: FUSO_REFERENCIA,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  });
  const partes = formatador.formatToParts(referencia);
  const ano = Number(partes.find((p) => p.type === "year")?.value);
  const mes = Number(partes.find((p) => p.type === "month")?.value);
  const dia = Number(partes.find((p) => p.type === "day")?.value);
  return { ano, mes, dia };
}

export function calcularAnosCompletos(
  dataISO: string,
  referencia: Date = new Date(),
): number {
  const [anoInicio = 0, mesInicio = 1, diaInicio = 1] = dataISO
    .split("-")
    .map(Number);
  const { ano, mes, dia } = extrairDataLisboa(referencia);

  let anos = ano - anoInicio;
  if (mes < mesInicio || (mes === mesInicio && dia < diaInicio)) {
    anos -= 1;
  }
  return Math.max(0, anos);
}

export function getProfileMetrics(referencia: Date = new Date()): ProfileMetrics {
  return {
    idade: calcularAnosCompletos(DATA_NASCIMENTO_ISO, referencia),
    experienciaAnos: calcularAnosCompletos(DATA_INICIO_EXPERIENCIA_ISO, referencia),
  };
}

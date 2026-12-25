export const DATA_NASCIMENTO_ISO = "2004-09-15";
export const DATA_INICIO_EXPERIENCIA_ISO = "2022-04-01";
export const FUSO_REFERENCIA = "Europe/Lisbon";

export interface LisbonCalendarDate {
  ano: number;
  mes: number;
  dia: number;
}

export interface ProfileMetrics {
  idade: number;
  experiencia: number;
  anoAtual: number;
}

/**
 * Extrai ano, mês e dia civis no fuso horário Europe/Lisbon,
 * garantindo cálculo determinístico em qualquer fuso do visitante.
 */
export function extrairDataLisboa(
  referencia: Date = new Date(),
): LisbonCalendarDate {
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

/**
 * Calcula o número de anos completos decorridos desde `dataISO` (YYYY-MM-DD)
 * até à data civil em Europe/Lisbon correspondente a `referencia`.
 */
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

export function calcularIdade(referencia: Date = new Date()): number {
  return calcularAnosCompletos(DATA_NASCIMENTO_ISO, referencia);
}

export function calcularExperiencia(referencia: Date = new Date()): number {
  return calcularAnosCompletos(DATA_INICIO_EXPERIENCIA_ISO, referencia);
}

export function obterMetricasPerfil(
  referencia: Date = new Date(),
): ProfileMetrics {
  const { ano } = extrairDataLisboa(referencia);
  return {
    idade: calcularIdade(referencia),
    experiencia: calcularExperiencia(referencia),
    anoAtual: ano,
  };
}

/**
 * Utilitários matemáticos puros para interpolação determinística ligada ao scroll.
 * Sem dependências externas — copiável diretamente para qualquer módulo.
 */

export function clamp01(value: number): number {
  if (value <= 0) return 0;
  if (value >= 1) return 1;
  return value;
}

export function lerp(start: number, end: number, t: number): number {
  return start + (end - start) * t;
}

export function inverseLerp(start: number, end: number, value: number): number {
  if (start === end) return 0;
  return clamp01((value - start) / (end - start));
}

export function smoothstep(edge0: number, edge1: number, value: number): number {
  const t = inverseLerp(edge0, edge1, value);
  return t * t * (3 - 2 * t);
}

export function easeOutCubic(t: number): number {
  const c = clamp01(t);
  return 1 - Math.pow(1 - c, 3);
}

/**
 * Calcula o progresso normalizado [0..1] de um segmento dentro de um intervalo total [0..1].
 */
export function segmentProgress(
  progress: number,
  start: number,
  end: number,
): number {
  return inverseLerp(start, end, progress);
}

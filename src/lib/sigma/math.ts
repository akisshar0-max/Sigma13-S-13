/** Recurrencia áurea usada como definición operativa de Sigma-13. */

export const PHI = (1 + Math.sqrt(5)) / 2;
export const PSI = -1 / PHI;

export const FREQUENCIES = [137, 369, 741, 963, 666, 1332] as const;

export type Frequency = (typeof FREQUENCIES)[number];

const MAX_N = 200;

export function s(n: number): bigint {
  assertN(n);
  let a = 0n;
  let b = 1n;
  for (let i = 0; i < n; i++) {
    const next = a + b;
    a = b;
    b = next;
  }
  return a;
}

/** Compañera de Lucas: el signo de ψⁿ pasa de resta a suma. */
export function lucas(n: number): bigint {
  assertN(n);
  if (n === 0) return 2n;
  let a = 2n;
  let b = 1n;
  for (let i = 1; i < n; i++) {
    const next = a + b;
    a = b;
    b = next;
  }
  return b;
}

export function thirteenDividesS(n: number): boolean {
  return s(n) % 13n === 0n;
}

/** 13 divide a S(n) si y solo si 7 divide a n. */
export function ruleAgrees(n: number): boolean {
  return thirteenDividesS(n) === (n % 7 === 0);
}

export function ratioText(n: number, digits = 12): string {
  if (n <= 0) return "—";
  const denom = s(n);
  if (denom === 0n) return "—";
  const scale = 10n ** BigInt(digits);
  const q = (s(n + 1) * scale) / denom;
  const whole = q / scale;
  const frac = (q % scale).toString().padStart(digits, "0");
  return `${whole}.${frac}`;
}

export function binetRound(n: number): string | null {
  if (n > 70) return null;
  const val = (PHI ** n - PSI ** n) / Math.sqrt(5);
  if (!Number.isFinite(val)) return null;
  return Math.round(val).toString();
}

export function groupInt(value: bigint): string {
  const neg = value < 0n;
  const digits = (neg ? -value : value).toString();
  const parts: string[] = [];
  for (let i = digits.length; i > 0; i -= 3) {
    parts.unshift(digits.slice(Math.max(0, i - 3), i));
  }
  return (neg ? "−" : "") + parts.join(" ");
}

export function formatHz(value: number): string {
  if (!Number.isFinite(value)) return "—";
  if (Math.abs(value - Math.round(value)) < 1e-6) return String(Math.round(value));
  return value.toFixed(2);
}

export function relate(a: number, b: number): string {
  if (b === 0) return "—";
  const q = Math.trunc(a / b);
  const r = a - q * b;
  if (r === 0) return `${a} = ${q} × ${b}`;
  return `${a} = ${q} × ${b} + ${r}`;
}

export function phiText(): string {
  return PHI.toFixed(12);
}

export function assertN(n: number): void {
  if (!Number.isInteger(n) || n < 0 || n > MAX_N) {
    throw new Error(`n tiene que ser un entero entre 0 y ${MAX_N}.`);
  }
}

export function isFrequency(hz: number): hz is Frequency {
  return (FREQUENCIES as readonly number[]).includes(hz);
}

export function ecoRow(n: number): number {
  return 137 * Number(s(n));
}

export function unfold369(k: number): number {
  return 369 * PHI ** k;
}

export const MAX_INDEX = MAX_N;

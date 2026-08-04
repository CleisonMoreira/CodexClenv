import type { BasisPoints, Cents } from "../domain/pricing";

export const BASIS_POINTS_TOTAL = 10_000;

export function assertNonNegativeInteger(value: number, field: string): void {
  if (!Number.isSafeInteger(value) || value < 0) {
    throw new RangeError(`${field} deve ser um inteiro não negativo.`);
  }
}

export function percentageOf(cents: Cents, basisPoints: BasisPoints): Cents {
  assertNonNegativeInteger(cents, "valor em centavos");
  assertNonNegativeInteger(basisPoints, "percentual em pontos-base");
  return Math.round((cents * basisPoints) / BASIS_POINTS_TOTAL);
}

import type { Cents, FeeBreakdown, FeeRule } from "../domain/pricing";
import { assertNonNegativeInteger, percentageOf } from "./money";

export function isRuleApplicable(rule: FeeRule, priceCents: Cents, at: Date): boolean {
  return rule.active &&
    priceCents >= rule.minimumPriceCents &&
    (rule.maximumPriceCents === null || priceCents <= rule.maximumPriceCents) &&
    at >= rule.validFrom &&
    (rule.validUntil === null || at <= rule.validUntil);
}

export function selectFeeRule(
  rules: readonly FeeRule[],
  priceCents: Cents,
  at: Date,
): FeeRule {
  assertNonNegativeInteger(priceCents, "preço");
  const applicable = rules.filter((rule) => isRuleApplicable(rule, priceCents, at));
  if (applicable.length !== 1) {
    throw new Error(`Esperada uma regra aplicável; encontradas ${applicable.length}.`);
  }
  return applicable[0]!;
}

export function calculateChannelFees(priceCents: Cents, rule: FeeRule): FeeBreakdown {
  assertNonNegativeInteger(priceCents, "preço");
  assertNonNegativeInteger(rule.fixedFeeCents, "taxa fixa");
  const percentageFeeCents = percentageOf(priceCents, rule.percentageFeeBasisPoints);
  const paymentFeeCents = percentageOf(priceCents, rule.paymentFeeBasisPoints);
  return {
    ruleId: rule.id,
    percentageFeeCents,
    paymentFeeCents,
    fixedFeeCents: rule.fixedFeeCents,
    totalFeeCents: percentageFeeCents + paymentFeeCents + rule.fixedFeeCents,
  };
}

import type {
  BasisPoints, ChannelComparison, Cents, FeeRule, ProfitInput, ProfitResult,
} from "../domain/pricing";
import { calculateChannelFees, isRuleApplicable, selectFeeRule } from "./channel-fees";
import { BASIS_POINTS_TOTAL, assertNonNegativeInteger, percentageOf } from "./money";

export function calculateNetProfit(input: ProfitInput): ProfitResult {
  assertNonNegativeInteger(input.salePriceCents, "preço");
  assertNonNegativeInteger(input.productCostCents, "custo do produto");
  const taxCents = percentageOf(input.salePriceCents, input.taxBasisPoints ?? 0);
  const netRevenueCents = input.salePriceCents - input.fees.totalFeeCents - taxCents -
    (input.advertisingCostCents ?? 0) - (input.discountCents ?? 0) -
    (input.sellerShippingCostCents ?? 0);
  const netProfitCents = netRevenueCents - input.productCostCents;
  const marginBasisPoints = input.salePriceCents === 0
    ? 0
    : Math.round((netProfitCents * BASIS_POINTS_TOTAL) / input.salePriceCents);
  return { netRevenueCents, netProfitCents, marginBasisPoints, taxCents };
}

export interface SuggestedPriceInput {
  readonly productCostCents: Cents;
  readonly desiredProfitCents: Cents;
  readonly rules: readonly FeeRule[];
  readonly at: Date;
  readonly taxBasisPoints?: BasisPoints;
  readonly advertisingCostCents?: Cents;
  readonly discountCents?: Cents;
  readonly sellerShippingCostCents?: Cents;
}

export function calculateSuggestedPrice(input: SuggestedPriceInput): Cents {
  const fixedOtherCosts = input.productCostCents + input.desiredProfitCents +
    (input.advertisingCostCents ?? 0) + (input.discountCents ?? 0) +
    (input.sellerShippingCostCents ?? 0);
  assertNonNegativeInteger(fixedOtherCosts, "custos e lucro desejado");

  const candidates = input.rules.filter((rule) => rule.active && input.at >= rule.validFrom &&
    (rule.validUntil === null || input.at <= rule.validUntil)).flatMap((rule) => {
      const variableRate = rule.percentageFeeBasisPoints + rule.paymentFeeBasisPoints +
        (input.taxBasisPoints ?? 0);
      if (variableRate >= BASIS_POINTS_TOTAL) return [];
      let candidate = Math.ceil(
        ((fixedOtherCosts + rule.fixedFeeCents) * BASIS_POINTS_TOTAL) /
        (BASIS_POINTS_TOTAL - variableRate),
      );
      candidate = Math.max(candidate, rule.minimumPriceCents);
      if (!isRuleApplicable(rule, candidate, input.at)) return [];

      // Arredondamentos por parcela podem exigir alguns centavos além da fórmula algébrica.
      while (calculateNetProfit({
        salePriceCents: candidate,
        productCostCents: input.productCostCents,
        fees: calculateChannelFees(candidate, rule),
        ...(input.taxBasisPoints === undefined ? {} : { taxBasisPoints: input.taxBasisPoints }),
        ...(input.advertisingCostCents === undefined ? {} : { advertisingCostCents: input.advertisingCostCents }),
        ...(input.discountCents === undefined ? {} : { discountCents: input.discountCents }),
        ...(input.sellerShippingCostCents === undefined ? {} : { sellerShippingCostCents: input.sellerShippingCostCents }),
      }).netProfitCents < input.desiredProfitCents) candidate++;
      return isRuleApplicable(rule, candidate, input.at) ? [candidate] : [];
    });

  if (candidates.length === 0) throw new Error("Nenhuma faixa produz um preço válido.");
  return Math.min(...candidates);
}

export function compareChannels(
  salePriceCents: Cents,
  rulesByChannel: Readonly<Record<string, readonly FeeRule[]>>,
  at: Date,
  costs: Omit<ProfitInput, "salePriceCents" | "fees">,
): ChannelComparison[] {
  return Object.entries(rulesByChannel).map(([channelId, rules]) => {
    const rule = selectFeeRule(rules, salePriceCents, at);
    const fees = calculateChannelFees(salePriceCents, rule);
    return { channelId, ruleId: rule.id, totalFeeCents: fees.totalFeeCents,
      ...calculateNetProfit({ salePriceCents, fees, ...costs }) };
  }).sort((a, b) => b.netProfitCents - a.netProfitCents);
}

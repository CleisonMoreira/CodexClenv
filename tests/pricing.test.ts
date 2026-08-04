import { describe, expect, it } from "vitest";
import { calculateChannelFees, selectFeeRule } from "../lib/calculations/channel-fees";
import { calculateProductCost } from "../lib/calculations/product-cost";
import {
  calculateNetProfit, calculateSuggestedPrice, compareChannels,
} from "../lib/calculations/price-simulator";
import type { FeeRule } from "../lib/domain/pricing";

const at = new Date("2026-08-04T12:00:00.000Z");

function rule(overrides: Partial<FeeRule> = {}): FeeRule {
  return {
    id: "rule-a", channelId: "channel-a", name: "Cenário de teste",
    minimumPriceCents: 0, maximumPriceCents: null,
    percentageFeeBasisPoints: 1_000, paymentFeeBasisPoints: 0,
    fixedFeeCents: 400, validFrom: new Date("2026-01-01T00:00:00.000Z"),
    validUntil: null, active: true, ...overrides,
  };
}

describe("calculateProductCost", () => {
  it("soma materiais, quantidades fracionárias e perda", () => {
    expect(calculateProductCost([
      { name: "tecido", unitCostCents: 200, quantity: 1.5, wasteBasisPoints: 1_000 },
      { name: "embalagem", unitCostCents: 150, quantity: 1 },
    ])).toBe(480);
  });

  it("rejeita custo negativo", () => {
    expect(() => calculateProductCost([{ name: "inválido", unitCostCents: -1, quantity: 1 }]))
      .toThrow(RangeError);
  });
});

describe("regras e taxas", () => {
  it("seleciona pela faixa e vigência e calcula parcelas", () => {
    const selected = selectFeeRule([
      rule({ id: "low", maximumPriceCents: 7_999 }),
      rule({ id: "high", minimumPriceCents: 8_000, fixedFeeCents: 1_600 }),
    ], 8_000, at);
    expect(selected.id).toBe("high");
    expect(calculateChannelFees(8_000, selected)).toEqual({
      ruleId: "high", percentageFeeCents: 800, paymentFeeCents: 0,
      fixedFeeCents: 1_600, totalFeeCents: 2_400,
    });
  });

  it("falha de forma segura com faixas sobrepostas", () => {
    expect(() => selectFeeRule([rule(), rule({ id: "duplicate" })], 1_000, at))
      .toThrow("encontradas 2");
  });
});

describe("lucro", () => {
  it("considera todas as deduções e calcula margem", () => {
    const fees = calculateChannelFees(10_000, rule());
    expect(calculateNetProfit({
      salePriceCents: 10_000, productCostCents: 2_000, fees,
      taxBasisPoints: 500, advertisingCostCents: 300, discountCents: 200,
      sellerShippingCostCents: 600,
    })).toEqual({ netRevenueCents: 7_000, netProfitCents: 5_000,
      marginBasisPoints: 5_000, taxCents: 500 });
  });
});

describe("calculateSuggestedPrice", () => {
  it("calcula o menor preço que entrega o lucro desejado", () => {
    const suggested = calculateSuggestedPrice({
      productCostCents: 2_000, desiredProfitCents: 2_000,
      rules: [rule()], at, taxBasisPoints: 500, advertisingCostCents: 100,
    });
    expect(suggested).toBe(5_295);
    const fees = calculateChannelFees(suggested, rule());
    expect(calculateNetProfit({ salePriceCents: suggested, productCostCents: 2_000,
      fees, taxBasisPoints: 500, advertisingCostCents: 100 }).netProfitCents).toBeGreaterThanOrEqual(2_000);
  });

  it("revalida o resultado nas faixas", () => {
    const suggested = calculateSuggestedPrice({
      productCostCents: 6_000, desiredProfitCents: 1_000, at,
      rules: [
        rule({ id: "low", maximumPriceCents: 7_999, fixedFeeCents: 0 }),
        rule({ id: "high", minimumPriceCents: 8_000, percentageFeeBasisPoints: 500, fixedFeeCents: 0 }),
      ],
    });
    expect(suggested).toBe(7_778);
  });
});

describe("compareChannels", () => {
  it("ordena canais pelo maior lucro", () => {
    const result = compareChannels(10_000, {
      caro: [rule({ id: "caro-rule", channelId: "caro", percentageFeeBasisPoints: 2_000 })],
      barato: [rule({ id: "barato-rule", channelId: "barato", percentageFeeBasisPoints: 500 })],
    }, at, { productCostCents: 2_000 });
    expect(result.map((item) => item.channelId)).toEqual(["barato", "caro"]);
    expect(result[0]?.netProfitCents).toBe(7_100);
  });
});

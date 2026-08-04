export type Cents = number;
export type BasisPoints = number;

export interface CostComponent {
  readonly name: string;
  readonly unitCostCents: Cents;
  readonly quantity: number;
  readonly wasteBasisPoints?: BasisPoints;
}

export interface FeeRule {
  readonly id: string;
  readonly channelId: string;
  readonly name: string;
  readonly minimumPriceCents: Cents;
  readonly maximumPriceCents: Cents | null;
  readonly percentageFeeBasisPoints: BasisPoints;
  readonly paymentFeeBasisPoints: BasisPoints;
  readonly fixedFeeCents: Cents;
  readonly validFrom: Date;
  readonly validUntil: Date | null;
  readonly active: boolean;
}

export interface FeeBreakdown {
  readonly ruleId: string;
  readonly percentageFeeCents: Cents;
  readonly paymentFeeCents: Cents;
  readonly fixedFeeCents: Cents;
  readonly totalFeeCents: Cents;
}

export interface ProfitInput {
  readonly salePriceCents: Cents;
  readonly productCostCents: Cents;
  readonly fees: FeeBreakdown;
  readonly taxBasisPoints?: BasisPoints;
  readonly advertisingCostCents?: Cents;
  readonly discountCents?: Cents;
  readonly sellerShippingCostCents?: Cents;
}

export interface ProfitResult {
  readonly netRevenueCents: Cents;
  readonly netProfitCents: Cents;
  readonly marginBasisPoints: BasisPoints;
  readonly taxCents: Cents;
}

export interface ChannelComparison extends ProfitResult {
  readonly channelId: string;
  readonly ruleId: string;
  readonly totalFeeCents: Cents;
}

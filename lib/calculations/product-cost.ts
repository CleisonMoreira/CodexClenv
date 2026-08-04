import type { Cents, CostComponent } from "../domain/pricing";
import { BASIS_POINTS_TOTAL, assertNonNegativeInteger } from "./money";

export function calculateProductCost(components: readonly CostComponent[]): Cents {
  return components.reduce((total, component) => {
    assertNonNegativeInteger(component.unitCostCents, `${component.name}: custo unitário`);
    if (!Number.isFinite(component.quantity) || component.quantity < 0) {
      throw new RangeError(`${component.name}: quantidade deve ser não negativa.`);
    }
    const waste = component.wasteBasisPoints ?? 0;
    assertNonNegativeInteger(waste, `${component.name}: perda`);

    const componentCost =
      component.unitCostCents * component.quantity *
      (1 + waste / BASIS_POINTS_TOTAL);
    return total + Math.round(componentCost);
  }, 0);
}

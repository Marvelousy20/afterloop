import type { CaseRecord, ProductRecord, PurchaseRecord } from "@/lib/domain/types";
import { caseTypeLabels } from "@/lib/labels";

export type CountRow = { label: string; count: number };

export function countBy<T>(items: T[], key: (item: T) => string): CountRow[] {
  const map = new Map<string, number>();
  for (const item of items) {
    const label = key(item).trim() || "Unspecified";
    map.set(label, (map.get(label) ?? 0) + 1);
  }
  return [...map.entries()]
    .map(([label, count]) => ({ label, count }))
    .sort((a, b) => b.count - a.count);
}

export function reliabilitySummary(
  cases: CaseRecord[],
  products: ProductRecord[],
  purchases: PurchaseRecord[],
) {
  const reasons = countBy(cases, (item) => caseTypeLabels[item.type]);
  const byProduct = countBy(cases, (item) => {
    const product = products.find((entry) => entry.id === item.productId);
    return product ? `${product.name} · ${product.sku}` : "Unlinked product";
  });
  const repeatFaults = byProduct.filter((row) => row.count > 1);
  const byBatch = countBy(
    cases.filter((item) => item.productId),
    (item) => products.find((entry) => entry.id === item.productId)?.batch || "No batch recorded",
  ).filter((row) => row.label !== "No batch recorded");
  const bySupplier = countBy(
    cases.filter((item) => item.productId),
    (item) =>
      products.find((entry) => entry.id === item.productId)?.supplier || "No supplier recorded",
  ).filter((row) => row.label !== "No supplier recorded");

  const costs = cases
    .map((item) => Number(item.resolutionCost))
    .filter((value) => Number.isFinite(value) && value > 0);
  const warrantySpend = costs.reduce((sum, value) => sum + value, 0);

  const purchaseCount = purchases.length;
  const caseCount = cases.length;
  const rate =
    purchaseCount > 0 ? Number(((caseCount / purchaseCount) * 100).toFixed(1)) : null;

  return {
    caseCount,
    purchaseCount,
    productCount: products.length,
    reasons,
    byProduct,
    repeatFaults,
    byBatch,
    bySupplier,
    warrantySpend,
    costEntries: costs.length,
    rate,
  };
}

"use client";

import { useWorkspace } from "@/components/workspace/workspace-provider";
import { formatMoney } from "@/lib/format";
import { reliabilitySummary, type CountRow } from "@/lib/reliability";

export default function ReliabilityPage() {
  const { cases, products, purchases, business } = useWorkspace();
  const summary = reliabilitySummary(cases, products, purchases);
  const locale = business?.locale ?? "en";
  const currency = business?.currency ?? "USD";

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm text-slate">Reliability</p>
        <h1 className="text-3xl">Product quality from entered records</h1>
        <p className="mt-2 max-w-2xl text-slate">
          These figures use only cases, products and purchases saved in this session.
          Rates appear only when a valid purchase denominator exists.
        </p>
      </div>

      {cases.length === 0 ? (
        <div className="rounded-[16px] border border-line bg-surface p-6">
          <h2 className="text-xl">No reliability data yet</h2>
          <p className="mt-2 text-slate">
            Add cases and product records to see return reasons, repeat faults, batch
            patterns and warranty expenditure.
          </p>
        </div>
      ) : (
        <>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <Metric label="Cases" value={String(summary.caseCount)} />
            <Metric label="Purchases" value={String(summary.purchaseCount)} />
            <Metric
              label="Cases per purchase"
              value={summary.rate === null ? "Needs purchases" : `${summary.rate}%`}
            />
            <Metric
              label="Recorded resolution cost"
              value={
                summary.costEntries
                  ? formatMoney(summary.warrantySpend, currency, locale)
                  : "No costs entered"
              }
            />
          </div>
          <ChartBlock title="Return and case reasons" rows={summary.reasons} />
          <ChartBlock title="Cases by product" rows={summary.byProduct} />
          <ChartBlock
            title="Repeat faults"
            rows={summary.repeatFaults}
            empty="No product currently has more than one recorded case."
          />
          <ChartBlock
            title="Batch patterns"
            rows={summary.byBatch}
            empty="No batch values are linked to current cases."
          />
          <ChartBlock
            title="Supplier patterns"
            rows={summary.bySupplier}
            empty="No supplier values are linked to current cases."
          />
        </>
      )}
    </div>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-[12px] border border-line bg-surface p-5">
      <p className="text-sm text-slate">{label}</p>
      <p className="mt-2 text-2xl tabular">{value}</p>
    </div>
  );
}

function ChartBlock({
  title,
  rows,
  empty = "No records in this view.",
}: {
  title: string;
  rows: CountRow[];
  empty?: string;
}) {
  const max = Math.max(...rows.map((row) => row.count), 1);
  return (
    <section className="rounded-[16px] border border-line bg-surface p-5">
      <h2 className="text-xl">{title}</h2>
      {rows.length === 0 ? (
        <p className="mt-3 text-sm text-slate">{empty}</p>
      ) : (
        <ul className="mt-4 space-y-3">
          {rows.map((row) => (
            <li key={row.label}>
              <div className="flex justify-between gap-3 text-sm">
                <span>{row.label}</span>
                <span className="tabular">{row.count}</span>
              </div>
              <div className="mt-1 h-2 rounded-full bg-lilac">
                <div
                  className="h-2 rounded-full bg-violet"
                  style={{ width: `${(row.count / max) * 100}%` }}
                />
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

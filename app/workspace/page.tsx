"use client";

import Link from "next/link";
import { ButtonLink } from "@/components/ui/button";
import { useWorkspace } from "@/components/workspace/workspace-provider";
import { statusLabels } from "@/lib/labels";

export default function WorkspaceOverviewPage() {
  const { cases, products, policies, purchases, business } = useWorkspace();
  const openCases = cases.filter((item) => item.status !== "resolved");

  return (
    <div className="space-y-8">
      <div>
        <p className="text-sm text-slate">Overview</p>
        <h1 className="text-3xl">After-sales operations</h1>
        <p className="mt-2 max-w-2xl text-slate">
          {business?.name} can record products, policies and cases here. Counts below
          come only from records entered in this session.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Stat label="Open cases" value={openCases.length} />
        <Stat label="Products" value={products.length} />
        <Stat label="Purchases" value={purchases.length} />
        <Stat label="Policies" value={policies.length} />
      </div>

      {cases.length === 0 ? (
        <div className="rounded-[16px] border border-line bg-surface p-6">
          <h2 className="text-xl">No cases yet</h2>
          <p className="mt-2 max-w-xl text-slate">
            Add products and policies first, then create a case when a customer issue
            needs review. This workspace starts empty.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <ButtonLink href="/workspace/products">Add products and policies</ButtonLink>
            <ButtonLink href="/workspace/cases" variant="secondary">
              Create a case
            </ButtonLink>
          </div>
        </div>
      ) : (
        <div className="rounded-[16px] border border-line bg-surface p-6">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-xl">Recent cases</h2>
            <Link href="/workspace/cases" className="text-sm font-semibold text-violet">
              View all
            </Link>
          </div>
          <ul className="mt-4 divide-y divide-line">
            {cases.slice(0, 5).map((item) => (
              <li key={item.id} className="flex items-center justify-between gap-3 py-3">
                <div>
                  <Link href={`/workspace/cases/${item.id}`} className="font-medium hover:text-violet">
                    {item.customerName || "Untitled case"}
                  </Link>
                  <p className="font-mono text-xs text-slate">{item.orderReference || item.id}</p>
                </div>
                <span className="text-sm text-slate">{statusLabels[item.status]}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

function Stat({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-[12px] border border-line bg-surface p-5">
      <p className="text-sm text-slate">{label}</p>
      <p className="mt-2 text-3xl tabular">{value}</p>
    </div>
  );
}

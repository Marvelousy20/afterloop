"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { Button, ButtonLink } from "@/components/ui/button";
import { Input, Select } from "@/components/ui/field";
import { emptyCase, useWorkspace } from "@/components/workspace/workspace-provider";
import type { CaseStatus, CaseType, Priority } from "@/lib/domain/types";
import {
  caseTypeLabels,
  eligibilityLabels,
  priorityLabels,
  statusLabels,
} from "@/lib/labels";

export default function CasesPage() {
  const router = useRouter();
  const { cases, upsertCase } = useWorkspace();
  const [query, setQuery] = useState("");
  const [type, setType] = useState("");
  const [status, setStatus] = useState("");
  const [priority, setPriority] = useState("");

  const filtered = useMemo(() => {
    return cases.filter((item) => {
      const haystack = `${item.customerName} ${item.orderReference} ${item.description}`.toLowerCase();
      return (
        haystack.includes(query.toLowerCase()) &&
        (!type || item.type === type) &&
        (!status || item.status === status) &&
        (!priority || item.priority === priority)
      );
    });
  }, [cases, priority, query, status, type]);

  function createCase() {
    const record = emptyCase();
    upsertCase(record);
    router.push(`/workspace/cases/${record.id}`);
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-sm text-slate">Cases</p>
          <h1 className="text-3xl">Customer issues</h1>
        </div>
        <Button onClick={createCase}>New case</Button>
      </div>

      <div className="grid gap-3 md:grid-cols-4">
        <Input
          aria-label="Search cases"
          placeholder="Search name or order reference"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <Select aria-label="Filter by type" value={type} onChange={(e) => setType(e.target.value)}>
          <option value="">All types</option>
          {Object.entries(caseTypeLabels).map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </Select>
        <Select aria-label="Filter by status" value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="">All statuses</option>
          {Object.entries(statusLabels).map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </Select>
        <Select
          aria-label="Filter by priority"
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
        >
          <option value="">All priorities</option>
          {Object.entries(priorityLabels).map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </Select>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-[16px] border border-line bg-surface p-6">
          <h2 className="text-xl">{cases.length === 0 ? "No cases recorded" : "No matching cases"}</h2>
          <p className="mt-2 text-slate">
            {cases.length === 0
              ? "Create a case to capture the customer issue, evidence filenames and a draft decision."
              : "Adjust search or filters to see other records."}
          </p>
        </div>
      ) : (
        <>
          <div className="hidden overflow-hidden rounded-[16px] border border-line bg-surface md:block">
            <table className="w-full text-left text-sm">
              <thead className="bg-porcelain text-slate">
                <tr>
                  <th className="px-4 py-3 font-medium">Case</th>
                  <th className="px-4 py-3 font-medium">Type</th>
                  <th className="px-4 py-3 font-medium">Eligibility</th>
                  <th className="px-4 py-3 font-medium">Status</th>
                  <th className="px-4 py-3 font-medium">Priority</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((item) => (
                  <tr key={item.id} className="border-t border-line">
                    <td className="px-4 py-3">
                      <Link href={`/workspace/cases/${item.id}`} className="font-medium hover:text-violet">
                        {item.customerName || "Untitled case"}
                      </Link>
                      <p className="font-mono text-xs text-slate">{item.orderReference || item.id}</p>
                    </td>
                    <td className="px-4 py-3">{caseTypeLabels[item.type as CaseType]}</td>
                    <td className="px-4 py-3">{eligibilityLabels[item.eligibility]}</td>
                    <td className="px-4 py-3">{statusLabels[item.status as CaseStatus]}</td>
                    <td className="px-4 py-3">{priorityLabels[item.priority as Priority]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="space-y-3 md:hidden">
            {filtered.map((item) => (
              <Link
                key={item.id}
                href={`/workspace/cases/${item.id}`}
                className="block rounded-[12px] border border-line bg-surface p-4"
              >
                <p className="font-medium">{item.customerName || "Untitled case"}</p>
                <p className="font-mono text-xs text-slate">{item.orderReference || item.id}</p>
                <p className="mt-2 text-sm text-slate">
                  {caseTypeLabels[item.type]} · {statusLabels[item.status]} · {priorityLabels[item.priority]}
                </p>
              </Link>
            ))}
          </div>
        </>
      )}
      <ButtonLink href="/workspace" variant="ghost">
        Back to overview
      </ButtonLink>
    </div>
  );
}

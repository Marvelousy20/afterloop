"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Field, Input, Select, Textarea } from "@/components/ui/field";
import { useWorkspace } from "@/components/workspace/workspace-provider";
import type {
  CaseRecord,
  CaseStatus,
  CaseType,
  Eligibility,
  Escalation,
  Priority,
  ResolutionType,
} from "@/lib/domain/types";
import { createId, formatDateTime } from "@/lib/format";
import {
  caseTypeLabels,
  eligibilityLabels,
  escalationLabels,
  priorityLabels,
  resolutionLabels,
  statusLabels,
} from "@/lib/labels";

export function CaseDetail({ id }: { id: string }) {
  const router = useRouter();
  const { cases, products, policies, upsertCase, deleteCase, business } = useWorkspace();
  const record = cases.find((item) => item.id === id);
  const [confirmDelete, setConfirmDelete] = useState(false);

  const locale = business?.locale ?? "en";

  if (!record) {
    return (
      <div className="rounded-[16px] border border-line bg-surface p-6">
        <h1 className="text-2xl">Case not found</h1>
        <p className="mt-2 text-slate">This case is not in the current session.</p>
        <Link href="/workspace/cases" className="mt-4 inline-block font-semibold text-violet">
          Back to cases
        </Link>
      </div>
    );
  }

  function save(next: CaseRecord, eventLabel?: string) {
    const updated: CaseRecord = {
      ...next,
      updatedAt: new Date().toISOString(),
      timeline: eventLabel
        ? [
            {
              id: createId("evt"),
              at: new Date().toISOString(),
              label: eventLabel,
              detail: "Updated in the workspace.",
            },
            ...next.timeline,
          ]
        : next.timeline,
    };
    upsertCase(updated);
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-sm text-slate">Case detail</p>
          <h1 className="text-3xl">{record.customerName || "Untitled case"}</h1>
          <p className="mt-1 font-mono text-sm text-slate">{record.id}</p>
        </div>
        <div className="flex gap-2">
          <Button variant="secondary" onClick={() => router.push("/workspace/cases")}>
            Back
          </Button>
          <Button variant="danger" onClick={() => setConfirmDelete(true)}>
            Delete
          </Button>
        </div>
      </div>

      {confirmDelete ? (
        <div className="rounded-[12px] border border-danger/30 bg-surface p-4">
          <p className="font-medium">Delete this case from the current session?</p>
          <div className="mt-3 flex gap-2">
            <Button
              variant="danger"
              onClick={() => {
                deleteCase(record.id);
                router.push("/workspace/cases");
              }}
            >
              Confirm delete
            </Button>
            <Button variant="secondary" onClick={() => setConfirmDelete(false)}>
              Cancel
            </Button>
          </div>
        </div>
      ) : null}

      <div className="grid gap-6 xl:grid-cols-2">
        <section className="space-y-4 rounded-[16px] border border-line bg-surface p-5">
          <h2 className="text-xl">Issue and evidence</h2>
          <Field label="Customer name" htmlFor="customerName">
            <Input
              id="customerName"
              value={record.customerName}
              onChange={(e) => save({ ...record, customerName: e.target.value })}
            />
          </Field>
          <Field label="Customer email" htmlFor="customerEmail">
            <Input
              id="customerEmail"
              type="email"
              value={record.customerEmail}
              onChange={(e) => save({ ...record, customerEmail: e.target.value })}
            />
          </Field>
          <Field label="Order reference" htmlFor="orderReference">
            <Input
              id="orderReference"
              className="font-mono"
              value={record.orderReference}
              onChange={(e) => save({ ...record, orderReference: e.target.value })}
            />
          </Field>
          <Field label="Product" htmlFor="productId">
            <Select
              id="productId"
              value={record.productId}
              onChange={(e) => save({ ...record, productId: e.target.value })}
            >
              <option value="">No product linked</option>
              {products.map((product) => (
                <option key={product.id} value={product.id}>
                  {product.name} · {product.sku}
                </option>
              ))}
            </Select>
          </Field>
          <Field label="Case type" htmlFor="type">
            <Select
              id="type"
              value={record.type}
              onChange={(e) => save({ ...record, type: e.target.value as CaseType })}
            >
              {Object.entries(caseTypeLabels).map(([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </Select>
          </Field>
          <Field label="Customer issue" htmlFor="description">
            <Textarea
              id="description"
              value={record.description}
              onChange={(e) => save({ ...record, description: e.target.value })}
            />
          </Field>
          <div>
            <p className="text-sm font-medium">Evidence filenames</p>
            {record.evidence.length === 0 ? (
              <p className="mt-1 text-sm text-slate">No evidence filenames recorded.</p>
            ) : (
              <ul className="mt-2 space-y-1 text-sm">
                {record.evidence.map((file) => (
                  <li key={file.name} className="font-mono">
                    {file.name}
                  </li>
                ))}
              </ul>
            )}
            <Field label="Add evidence filename" htmlFor="evidenceName" hint="File contents are not stored.">
              <Input
                id="evidenceName"
                onBlur={(e) => {
                  const name = e.target.value.trim();
                  if (!name) return;
                  save({
                    ...record,
                    evidence: [...record.evidence, { name, type: "recorded", size: 0 }],
                  });
                  e.target.value = "";
                }}
              />
            </Field>
          </div>
        </section>

        <section className="space-y-4 rounded-[16px] border border-line bg-surface p-5">
          <h2 className="text-xl">Policy and decision</h2>
          <p className="text-sm text-slate">
            Draft decisions stay local. Approval does not issue a refund, label or partner booking.
          </p>
          <Field label="Policy reference" htmlFor="policyId">
            <Select
              id="policyId"
              value={record.policyId}
              onChange={(e) => save({ ...record, policyId: e.target.value })}
            >
              <option value="">No policy linked</option>
              {policies.map((policy) => (
                <option key={policy.id} value={policy.id}>
                  {policy.title} · {policy.kind === "statutory" ? "Statutory" : "Merchant"} · v
                  {policy.version || "—"}
                </option>
              ))}
            </Select>
          </Field>
          <Field label="Eligibility" htmlFor="eligibility">
            <Select
              id="eligibility"
              value={record.eligibility}
              onChange={(e) =>
                save({ ...record, eligibility: e.target.value as Eligibility }, "Eligibility updated")
              }
            >
              {Object.entries(eligibilityLabels).map(([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </Select>
          </Field>
          <Field label="Operational status" htmlFor="status">
            <Select
              id="status"
              value={record.status}
              onChange={(e) =>
                save({ ...record, status: e.target.value as CaseStatus }, "Status updated")
              }
            >
              {Object.entries(statusLabels).map(([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </Select>
          </Field>
          <Field label="Priority" htmlFor="priority">
            <Select
              id="priority"
              value={record.priority}
              onChange={(e) => save({ ...record, priority: e.target.value as Priority })}
            >
              {Object.entries(priorityLabels).map(([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </Select>
          </Field>
          <Field label="Proposed resolution" htmlFor="resolution">
            <Select
              id="resolution"
              value={record.proposedResolution}
              onChange={(e) =>
                save(
                  { ...record, proposedResolution: e.target.value as ResolutionType },
                  "Draft resolution updated",
                )
              }
            >
              {Object.entries(resolutionLabels).map(([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </Select>
          </Field>
          <Field label="Escalation" htmlFor="escalation">
            <Select
              id="escalation"
              value={record.escalation}
              onChange={(e) =>
                save({ ...record, escalation: e.target.value as Escalation }, "Escalation updated")
              }
            >
              {Object.entries(escalationLabels).map(([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </Select>
          </Field>
          <Field label="Review notes" htmlFor="reviewNotes">
            <Textarea
              id="reviewNotes"
              value={record.reviewNotes}
              onChange={(e) => save({ ...record, reviewNotes: e.target.value })}
            />
          </Field>
          <div className="grid gap-3 sm:grid-cols-2">
            <Field label="Resolution cost" htmlFor="resolutionCost">
              <Input
                id="resolutionCost"
                inputMode="decimal"
                value={record.resolutionCost}
                onChange={(e) => save({ ...record, resolutionCost: e.target.value })}
              />
            </Field>
            <Field label="Cost currency" htmlFor="costCurrency">
              <Input
                id="costCurrency"
                value={record.costCurrency}
                onChange={(e) => save({ ...record, costCurrency: e.target.value })}
              />
            </Field>
          </div>
          <fieldset>
            <legend className="text-sm font-medium">Policy checklist</legend>
            <div className="mt-2 space-y-2">
              {record.policyChecklist.map((item) => (
                <label key={item.id} className="flex items-center gap-2 text-sm">
                  <input
                    type="checkbox"
                    checked={item.checked}
                    onChange={(e) =>
                      save({
                        ...record,
                        policyChecklist: record.policyChecklist.map((entry) =>
                          entry.id === item.id ? { ...entry, checked: e.target.checked } : entry,
                        ),
                      })
                    }
                  />
                  {item.label}
                </label>
              ))}
            </div>
          </fieldset>
          <Field
            label="Customer update draft"
            htmlFor="customerUpdateDraft"
            hint="Draft only. Messages are not sent from this workspace."
          >
            <Textarea
              id="customerUpdateDraft"
              value={record.customerUpdateDraft}
              onChange={(e) => save({ ...record, customerUpdateDraft: e.target.value })}
            />
          </Field>
        </section>
      </div>

      <section className="rounded-[16px] border border-line bg-surface p-5">
        <h2 className="text-xl">Timeline</h2>
        <ol className="mt-4 space-y-3">
          {record.timeline.map((event) => (
            <li key={event.id} className="border-l-2 border-lilac pl-4">
              <p className="font-medium">{event.label}</p>
              <p className="text-sm text-slate">{event.detail}</p>
              <p className="text-xs text-slate">{formatDateTime(event.at, locale)}</p>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}

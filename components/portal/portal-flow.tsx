"use client";

import Link from "next/link";
import { useState, useSyncExternalStore } from "react";
import { Button } from "@/components/ui/button";
import { Field, Input, Select, Textarea } from "@/components/ui/field";
import type { CaseType, EvidenceMeta, PortalDraft } from "@/lib/domain/types";
import { formatFileSize } from "@/lib/format";
import { caseTypeLabels } from "@/lib/labels";
import { clearSession, readSession, subscribeSession, writeSession } from "@/lib/storage/session";
import { isEmail, required, validateEvidenceFile } from "@/lib/validation";

const emptyDraft: PortalDraft = {
  orderReference: "",
  contactName: "",
  contactEmail: "",
  issueType: "warranty",
  description: "",
  evidence: [],
  savedAt: null,
};

const steps = ["Order", "Issue", "Evidence", "Review"];

export function PortalFlow() {
  const stored = useSyncExternalStore(
    subscribeSession,
    () => readSession<PortalDraft | null>("portal", null),
    () => null,
  );
  const [step, setStep] = useState(0);
  const [localDraft, setLocalDraft] = useState<PortalDraft | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [fileError, setFileError] = useState("");
  const draft = localDraft ?? stored ?? emptyDraft;
  const saved = Boolean(!localDraft && stored?.savedAt);

  function update(patch: Partial<PortalDraft>) {
    setLocalDraft({ ...draft, ...patch, savedAt: draft.savedAt });
  }

  function validateStep(index: number) {
    const next: Record<string, string> = {};
    if (index === 0) {
      const order = required(draft.orderReference, "Order reference");
      const name = required(draft.contactName, "Name");
      const email =
        required(draft.contactEmail, "Email") ??
        (isEmail(draft.contactEmail) ? null : "Enter a valid email.");
      if (order) next.orderReference = order;
      if (name) next.contactName = name;
      if (email) next.contactEmail = email;
    }
    if (index === 1) {
      const description = required(draft.description, "Issue description");
      if (description) next.description = description;
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function onFiles(files: FileList | null) {
    if (!files) return;
    const accepted: EvidenceMeta[] = [];
    for (const file of Array.from(files)) {
      const error = validateEvidenceFile(file);
      if (error) {
        setFileError(error);
        return;
      }
      accepted.push({ name: file.name, type: file.type, size: file.size });
    }
    setFileError("");
    update({ evidence: [...draft.evidence, ...accepted] });
  }

  function saveDraft() {
    if (!validateStep(0) || !validateStep(1)) {
      setStep(0);
      return;
    }
    const next = { ...draft, savedAt: new Date().toISOString() };
    writeSession("portal", next);
    setLocalDraft(null);
  }

  return (
    <div className="space-y-6">
      <div>
        <p className="kicker">Customer portal</p>
        <h1 className="mt-2 text-3xl">Prepare a product issue request</h1>
        <p className="mt-3 text-slate">
          Use this portal to organise the details of a warranty claim, return, repair
          or refund request. Saving keeps a draft on this device. It does not submit a
          claim to a merchant.
        </p>
      </div>

      <ol className="grid grid-cols-4 gap-2" aria-label="Request steps">
        {steps.map((label, index) => (
          <li
            key={label}
            className={`rounded-xl px-2 py-2 text-center text-xs font-semibold ${
              index === step ? "bg-violet text-white" : "bg-surface text-slate"
            }`}
          >
            {label}
          </li>
        ))}
      </ol>

      <div className="rounded-[16px] border border-line bg-surface p-5">
        {step === 0 ? (
          <div className="space-y-4">
            <Field label="Order reference" htmlFor="orderReference" error={errors.orderReference}>
              <Input
                id="orderReference"
                className="font-mono"
                value={draft.orderReference}
                onChange={(e) => update({ orderReference: e.target.value })}
              />
            </Field>
            <Field label="Your name" htmlFor="contactName" error={errors.contactName}>
              <Input
                id="contactName"
                value={draft.contactName}
                onChange={(e) => update({ contactName: e.target.value })}
              />
            </Field>
            <Field label="Email" htmlFor="contactEmail" error={errors.contactEmail}>
              <Input
                id="contactEmail"
                type="email"
                value={draft.contactEmail}
                onChange={(e) => update({ contactEmail: e.target.value })}
              />
            </Field>
          </div>
        ) : null}

        {step === 1 ? (
          <div className="space-y-4">
            <Field label="Issue type" htmlFor="issueType">
              <Select
                id="issueType"
                value={draft.issueType}
                onChange={(e) => update({ issueType: e.target.value as CaseType })}
              >
                {Object.entries(caseTypeLabels).map(([value, label]) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
              </Select>
            </Field>
            <Field label="Describe the issue" htmlFor="description" error={errors.description}>
              <Textarea
                id="description"
                value={draft.description}
                onChange={(e) => update({ description: e.target.value })}
              />
            </Field>
          </div>
        ) : null}

        {step === 2 ? (
          <div className="space-y-4">
            <Field
              label="Evidence"
              htmlFor="evidence"
              hint="Optional photos, videos or PDFs up to 8 MB. Files stay on this device and are not uploaded."
              error={fileError}
            >
              <Input
                id="evidence"
                type="file"
                accept="image/*,video/mp4,video/quicktime,application/pdf"
                multiple
                onChange={(e) => onFiles(e.target.files)}
              />
            </Field>
            {draft.evidence.length ? (
              <ul className="space-y-2">
                {draft.evidence.map((file) => (
                  <li key={`${file.name}-${file.size}`} className="flex items-center justify-between gap-3 text-sm">
                    <span>
                      {file.name} · {formatFileSize(file.size)}
                    </span>
                    <button
                      type="button"
                      className="font-semibold text-violet"
                      onClick={() =>
                        update({
                          evidence: draft.evidence.filter((item) => item !== file),
                        })
                      }
                    >
                      Remove
                    </button>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-slate">No evidence selected.</p>
            )}
          </div>
        ) : null}

        {step === 3 ? (
          <div className="space-y-3 text-sm">
            <Summary label="Order reference" value={draft.orderReference} mono />
            <Summary label="Name" value={draft.contactName} />
            <Summary label="Email" value={draft.contactEmail} />
            <Summary label="Issue type" value={caseTypeLabels[draft.issueType]} />
            <Summary label="Description" value={draft.description} />
            <Summary
              label="Evidence"
              value={
                draft.evidence.length
                  ? draft.evidence.map((file) => file.name).join(", ")
                  : "None selected"
              }
            />
            <p className="pt-2 text-slate">
              To open an actual claim, contact the merchant with this order reference
              and issue description. This draft is not a tracking number and is not
              visible to the business workspace.
            </p>
          </div>
        ) : null}

        <div className="mt-6 flex flex-wrap gap-3">
          {step > 0 ? (
            <Button type="button" variant="secondary" onClick={() => setStep((value) => value - 1)}>
              Back
            </Button>
          ) : null}
          {step < 3 ? (
            <Button
              type="button"
              onClick={() => {
                if (validateStep(step)) setStep((value) => value + 1);
              }}
            >
              Continue
            </Button>
          ) : (
            <Button type="button" onClick={saveDraft}>
              Save request draft
            </Button>
          )}
        </div>
      </div>

      {saved ? (
        <div className="rounded-[12px] border border-line bg-lilac/60 p-4 text-sm">
          Request draft saved on this device. Contact the merchant to raise the actual
          claim. You can return to this portal during the current browser session to
          review the draft.
        </div>
      ) : null}

      <div className="flex flex-wrap gap-4 text-sm">
        <Link href="/portal/safety" className="font-semibold text-violet">
          Urgent safety issue
        </Link>
        <Link href="/portal/dispute" className="font-semibold text-violet">
          Dispute a decision
        </Link>
        <Link href="/portal/draft" className="font-semibold text-violet">
          View saved draft
        </Link>
        <button
          type="button"
          className="font-semibold text-slate"
          onClick={() => {
            clearSession("portal");
            setLocalDraft(emptyDraft);
            setStep(0);
          }}
        >
          Clear draft
        </button>
      </div>
    </div>
  );
}

function Summary({
  label,
  value,
  mono = false,
}: {
  label: string;
  value: string;
  mono?: boolean;
}) {
  return (
    <div>
      <p className="text-slate">{label}</p>
      <p className={mono ? "font-mono" : ""}>{value || "—"}</p>
    </div>
  );
}

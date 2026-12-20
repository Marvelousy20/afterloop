"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import type { PortalDraft } from "@/lib/domain/types";
import { formatDateTime } from "@/lib/format";
import { caseTypeLabels } from "@/lib/labels";
import { readSession, subscribeSession } from "@/lib/storage/session";

export default function PortalDraftPage() {
  const draft = useSyncExternalStore(
    subscribeSession,
    () => readSession<PortalDraft | null>("portal", null),
    () => null,
  );

  if (!draft?.savedAt) {
    return (
      <div className="rounded-[16px] border border-line bg-surface p-6">
        <h1 className="text-2xl">No saved draft</h1>
        <p className="mt-2 text-slate">
          Prepare a request in the customer portal to keep a local draft for this session.
        </p>
        <Link href="/portal" className="mt-4 inline-block font-semibold text-violet">
          Open portal
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-4 rounded-[16px] border border-line bg-surface p-6">
      <h1 className="text-2xl">Saved request draft</h1>
      <p className="text-sm text-slate">
        Saved {formatDateTime(draft.savedAt)}. This is a local draft, not a submitted claim.
      </p>
      <dl className="space-y-3 text-sm">
        <div>
          <dt className="text-slate">Order reference</dt>
          <dd className="font-mono">{draft.orderReference}</dd>
        </div>
        <div>
          <dt className="text-slate">Issue</dt>
          <dd>
            {caseTypeLabels[draft.issueType]} · {draft.description}
          </dd>
        </div>
      </dl>
      <p className="text-sm text-slate">
        Contact the merchant with these details to raise the actual claim.
      </p>
      <Link href="/portal" className="inline-block font-semibold text-violet">
        Edit draft
      </Link>
    </div>
  );
}

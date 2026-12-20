import Link from "next/link";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Dispute a decision",
  description: "How to request human review if you disagree with an after-sales decision.",
  path: "/portal/dispute",
});

export default function DisputePage() {
  return (
    <article className="rounded-[16px] border border-line bg-surface p-6">
      <p className="kicker">Human assistance</p>
      <h1 className="mt-2 text-3xl">Dispute a decision</h1>
      <div className="mt-4 space-y-4 text-slate">
        <p>
          If you disagree with a warranty, return or refund decision, contact the
          merchant and ask for a specialist review. Include your order reference, the
          original issue and any evidence you already shared.
        </p>
        <p>
          Merchant policy does not replace statutory consumer rights that may apply in
          your country. A disputed case should be reviewed by a person. This portal
          cannot reopen or overturn a merchant decision.
        </p>
      </div>
      <Link href="/portal" className="mt-6 inline-block font-semibold text-violet">
        Return to portal
      </Link>
    </article>
  );
}

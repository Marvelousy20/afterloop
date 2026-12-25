import Link from "next/link";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Urgent safety issue",
  description: "Guidance for urgent product safety issues raised through the ResolvDeck customer portal.",
  path: "/portal/safety",
});

export default function SafetyPage() {
  return (
    <article className="rounded-[16px] border border-line bg-surface p-6">
      <p className="kicker">Safety</p>
      <h1 className="mt-2 text-3xl">Urgent safety issue</h1>
      <div className="mt-4 space-y-4 text-slate">
        <p>
          If a product is overheating, smoking, sparking, leaking, swelling or has
          caused injury, stop using it. Move away from the product if it is unsafe to
          remain nearby, and contact local emergency services when there is immediate
          danger.
        </p>
        <p>
          ResolvDeck does not provide repair instructions for hazardous faults. Contact
          the merchant or manufacturer and ask for human assistance. Do not attempt to
          open, charge or repair a product that may be unsafe.
        </p>
      </div>
      <Link href="/portal" className="mt-6 inline-block font-semibold text-violet">
        Return to portal
      </Link>
    </article>
  );
}

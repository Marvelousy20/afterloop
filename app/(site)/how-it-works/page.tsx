import {
  CheckCircle2,
  ClipboardCheck,
  GitBranch,
  MessageSquare,
  Package,
} from "lucide-react";
import { CtaPanel } from "@/components/marketing/cta-panel";
import { IconBadge } from "@/components/ui/icon-badge";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "How it works",
  description:
    "Follow the ResolvDeck after-sales journey from customer request through purchase verification, resolution, fulfilment and completion.",
  path: "/how-it-works",
});

const steps = [
  {
    icon: MessageSquare,
    title: "Submit a request",
    copy: "Customers describe a product issue and attach receipts, photos or videos where needed through a dedicated portal.",
  },
  {
    icon: ClipboardCheck,
    title: "Verify purchase and coverage",
    copy: "AI is designed to connect the request to purchase records and applicable warranty and return policies.",
  },
  {
    icon: GitBranch,
    title: "Find the right resolution",
    copy: "Evidence and policy guide the choice of troubleshooting, repair, exchange, return or refund; complex cases go to a specialist.",
  },
  {
    icon: Package,
    title: "Coordinate fulfilment",
    copy: "Approved resolutions can be routed to authorized repair, warehouse and logistics partners.",
  },
  {
    icon: CheckCircle2,
    title: "Keep customers informed",
    copy: "Track progress from request to verified completion, with clear status updates along the way.",
  },
];

export default function HowItWorksPage() {
  return (
    <>
      <section className="section-pad">
        <div className="container-page max-w-3xl">
          <p className="kicker">How it works</p>
          <h1 className="mt-3 text-4xl md:text-5xl">
            From the first complaint to a verified resolution.
          </h1>
          <p className="mt-5 text-lg text-slate">
            ResolvDeck is designed to coordinate after-sales work as one case. Customers
            raise the issue. AI assists with verification and recommendation. The
            business keeps policy control, and partners carry out approved fulfilment.
          </p>
        </div>
      </section>

      <section className="pb-16">
        <div className="container-page">
          <ol className="relative space-y-6 border-l border-line pl-6 md:space-y-0 md:border-l-0 md:pl-0">
            {steps.map((step, index) => (
              <li
                key={step.title}
                className="relative rounded-[16px] border border-line bg-surface p-6 md:grid md:grid-cols-[88px_1fr] md:items-start md:gap-6"
              >
                <div className="flex items-center gap-3">
                  <IconBadge icon={step.icon} tone={index % 2 ? "coral" : "violet"} />
                  <span className="font-mono text-sm text-slate md:hidden">0{index + 1}</span>
                </div>
                <div>
                  <p className="hidden font-mono text-sm text-violet md:block">Step {index + 1}</p>
                  <h2 className="mt-1 text-2xl">{step.title}</h2>
                  <p className="mt-2 max-w-3xl text-slate">{step.copy}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section-pad bg-surface">
        <div className="container-page grid gap-8 md:grid-cols-3">
          {[
            {
              title: "Routine cases",
              copy: "AI is designed to handle verification, classification and routine updates within limits the business defines.",
            },
            {
              title: "Specialist review",
              copy: "Disputed decisions, suspected duplicates and safety-critical faults are escalated for human attention.",
            },
            {
              title: "Customer rights",
              copy: "Merchant policy does not replace statutory consumer rights. Eligibility is reviewed, never assumed.",
            },
          ].map((item) => (
            <article key={item.title}>
              <h2 className="text-2xl">{item.title}</h2>
              <p className="mt-3 text-slate">{item.copy}</p>
            </article>
          ))}
        </div>
      </section>
      <CtaPanel />
    </>
  );
}

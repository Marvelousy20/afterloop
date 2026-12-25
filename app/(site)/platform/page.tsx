import Image from "next/image";
import {
  ChartNoAxesColumn,
  ClipboardCheck,
  GitBranch,
  MessageSquare,
  Package,
  ShieldCheck,
} from "lucide-react";
import { CtaPanel } from "@/components/marketing/cta-panel";
import { IconBadge } from "@/components/ui/icon-badge";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Platform",
  description:
    "See how ResolvDeck is designed to coordinate warranty claims, returns, repairs and refunds with policy-guided AI and human review.",
  path: "/platform",
});

const capabilities = [
  {
    icon: MessageSquare,
    title: "Customer self-service",
    copy: "Customers describe an issue, share purchase references and attach evidence through a dedicated portal.",
  },
  {
    icon: ClipboardCheck,
    title: "Purchase and policy context",
    copy: "Businesses bring catalogues, purchase records, warranty terms and return rules into the same workspace.",
  },
  {
    icon: GitBranch,
    title: "AI-assisted review",
    copy: "AI is designed to analyse evidence, verify coverage and recommend a resolution within the merchant’s policy.",
  },
  {
    icon: ShieldCheck,
    title: "Human oversight",
    copy: "Complex, disputed, suspicious or safety-critical cases stay with a specialist. A risk flag is never treated as proof of fraud.",
  },
  {
    icon: Package,
    title: "Fulfilment coordination",
    copy: "Approved repairs, replacements, returns and collections can be routed to authorized partners.",
  },
  {
    icon: ChartNoAxesColumn,
    title: "Reliability intelligence",
    copy: "Case history can reveal recurring faults, batch patterns and warranty cost, using the business’s own records.",
  },
];

export default function PlatformPage() {
  return (
    <>
      <section className="section-pad">
        <div className="container-page grid items-center gap-10 lg:grid-cols-2">
          <div>
            <p className="kicker">Platform</p>
            <h1 className="mt-3 text-4xl md:text-5xl">
              An intelligent after-sales department, under your control.
            </h1>
            <p className="mt-5 text-lg text-slate">
              ResolvDeck is designed to manage the journey from a customer complaint to
              troubleshooting, assessment, repair, exchange, return or refund. Your
              policies, purchase records and approvals remain the source of truth.
            </p>
          </div>
          <div className="relative min-h-[280px] overflow-hidden rounded-[16px]">
            <Image
              src="/images/industrial.jpg"
              alt="Engineer reviewing product quality in a manufacturing setting"
              fill
              className="object-cover"
              sizes="(min-width: 1024px) 560px, 100vw"
            />
          </div>
        </div>
      </section>

      <section className="section-pad bg-surface">
        <div className="container-page grid gap-4 md:grid-cols-2">
          {capabilities.map((item, index) => (
            <article key={item.title} className="rounded-[12px] border border-line p-6">
              <IconBadge icon={item.icon} tone={index % 2 === 0 ? "violet" : "coral"} />
              <h2 className="mt-4 text-2xl">{item.title}</h2>
              <p className="mt-3 text-slate">{item.copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section-pad">
        <div className="container-page grid gap-10 lg:grid-cols-2">
          <div>
            <h2 className="text-3xl">What stays with the business</h2>
            <ul className="mt-5 space-y-3 text-slate">
              <li>Warranty and return policies, including statutory rights.</li>
              <li>Approval of repairs, replacements, returns and refunds.</li>
              <li>Escalation of safety issues, disputes and unusual claims.</li>
              <li>Relationships with repair, warehouse and logistics partners.</li>
            </ul>
          </div>
          <div className="relative min-h-[260px] overflow-hidden rounded-[16px]">
            <Image
              src="/images/warehouse.jpg"
              alt="Warehouse storage used for product fulfilment"
              fill
              className="object-cover"
              sizes="(min-width: 1024px) 560px, 100vw"
            />
          </div>
        </div>
      </section>
      <CtaPanel />
    </>
  );
}

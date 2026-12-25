import Image from "next/image";
import {
  ArrowRightLeft,
  Car,
  CheckCircle2,
  ClipboardCheck,
  Factory,
  GitBranch,
  Laptop,
  MessageSquare,
  Package,
  RefreshCcw,
  ShieldCheck,
  Shirt,
  ShoppingBag,
  Wrench,
} from "lucide-react";
import { CtaPanel } from "@/components/marketing/cta-panel";
import { HeroComposition } from "@/components/marketing/hero-composition";
import { ButtonLink } from "@/components/ui/button";
import { IconBadge } from "@/components/ui/icon-badge";

const workflow = [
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
    copy: "Evidence and policy guide the choice of troubleshooting, repair, exchange, return or refund. Complex cases go to a specialist.",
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

const resolutions = [
  {
    icon: Wrench,
    title: "Repair",
    copy: "Route eligible faults to authorized assessment and repair, with the business retaining approval.",
    image: "/images/repair.jpg",
    alt: "Technician repairing an electronic device",
  },
  {
    icon: RefreshCcw,
    title: "Exchange",
    copy: "Replace a product when policy and evidence support an exchange rather than a repair.",
    image: "/images/headphones.jpg",
    alt: "Consumer electronics product prepared for replacement",
  },
  {
    icon: ArrowRightLeft,
    title: "Return or refund",
    copy: "Handle returns and refunds against merchant rules and applicable statutory rights.",
    image: "/images/packing.jpg",
    alt: "Warehouse aisle used for returns handling",
  },
  {
    icon: ShieldCheck,
    title: "Troubleshooting",
    copy: "Offer guided product assistance when a case can be resolved without a physical return.",
    image: "/images/appliance.jpg",
    alt: "Home appliances that may need after-sales support",
  },
];

const industries = [
  {
    icon: Laptop,
    title: "Electronics and appliances",
    copy: "Warranty repairs, replacements and accessory faults.",
  },
  {
    icon: ShoppingBag,
    title: "E-commerce",
    copy: "Damaged deliveries, returns and refund coordination.",
  },
  {
    icon: Shirt,
    title: "Furniture and fashion",
    copy: "Fit, damage and quality issues after the sale.",
  },
  {
    icon: Car,
    title: "Automobile dealerships",
    copy: "Service claims that need purchase and coverage context.",
  },
  {
    icon: Factory,
    title: "Industrial equipment",
    copy: "Distributor after-sales for installed or supplied machinery.",
  },
];

export default function HomePage() {
  return (
    <>
      <section className="overflow-hidden bg-[linear-gradient(180deg,#efeafb_0%,#f8f7f4_58%)]">
        <div className="container-page grid items-center gap-12 py-14 lg:grid-cols-2 lg:py-20">
          <div>
            <p className="kicker">AI-powered after-sales operations</p>
            <h1 className="mt-4 max-w-xl text-[40px] leading-[1.05] text-ink md:text-[68px]">
              The sale is just the beginning.
            </h1>
            <p className="mt-5 max-w-xl text-lg text-slate">
              Transform warranty claims, product returns, repairs and refunds into
              seamless customer experiences with AI-powered after-sales management.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/get-started">Get started</ButtonLink>
              <ButtonLink href="/how-it-works" variant="secondary">
                See how it works
              </ButtonLink>
            </div>
          </div>
          <HeroComposition />
        </div>
      </section>

      <section className="section-pad">
        <div className="container-page grid items-center gap-10 lg:grid-cols-2">
          <div className="relative min-h-[320px] overflow-hidden rounded-[16px]">
            <Image
              src="/images/care.jpg"
              alt="Customer care professional ready to support a product issue"
              fill
              className="object-cover object-[center_28%]"
              sizes="(min-width: 1024px) 560px, 100vw"
            />
          </div>
          <div>
            <p className="kicker">Why after-sales needs a system</p>
            <h2 className="mt-3 text-3xl md:text-4xl">
              A faulty product should not send customers through disconnected teams.
            </h2>
            <div className="mt-8 space-y-6">
              {[
                {
                  title: "Less coordination",
                  copy: "Keep retailers, repair centres, warehouses and logistics partners on one case instead of scattered messages.",
                },
                {
                  title: "Clearer decisions",
                  copy: "Bring purchase records, product details and policy into the same review, with human oversight where it matters.",
                },
                {
                  title: "Better customer visibility",
                  copy: "Give customers a dedicated place to raise an issue and follow the path from request to resolution.",
                },
              ].map((item) => (
                <div key={item.title} className="border-l-2 border-coral pl-4">
                  <h3 className="text-xl">{item.title}</h3>
                  <p className="mt-1 text-slate">{item.copy}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-pad bg-surface">
        <div className="container-page">
          <p className="kicker">From complaint to completion</p>
          <h2 className="mt-3 max-w-2xl text-3xl md:text-4xl">
            One case carries the journey from first report to verified resolution.
          </h2>
          <div className="mt-10 grid gap-4 md:grid-cols-4">
            {["Customer request", "Coverage review", "Resolution decision", "Fulfilment and close"].map(
              (label, index) => (
                <div key={label} className="rounded-[12px] border border-line bg-porcelain p-5">
                  <p className="font-mono text-sm text-violet">0{index + 1}</p>
                  <p className="mt-3 text-lg font-semibold">{label}</p>
                </div>
              ),
            )}
          </div>
          <p className="mt-6 max-w-3xl text-slate">
            The business keeps control of its policies and approvals. AI is designed to
            assist with evidence, verification and routine coordination. Safety-critical,
            disputed or unusual cases remain with a specialist.
          </p>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-page">
          <p className="kicker">How it works</p>
          <h2 className="mt-3 text-3xl md:text-4xl">Five stages, one accountable case.</h2>
          <ol className="mt-10 grid gap-4 lg:grid-cols-5">
            {workflow.map((item, index) => (
              <li key={item.title} className="rounded-[12px] border border-line bg-surface p-5">
                <IconBadge icon={item.icon} tone={index % 2 === 0 ? "violet" : "coral"} />
                <p className="mt-4 font-mono text-xs text-slate">Step {index + 1}</p>
                <h3 className="mt-1 text-lg">{item.title}</h3>
                <p className="mt-2 text-sm text-slate">{item.copy}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section-pad bg-surface">
        <div className="container-page">
          <p className="kicker">Resolution types</p>
          <h2 className="mt-3 text-3xl md:text-4xl">The right outcome depends on the case.</h2>
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {resolutions.map((item, index) => (
              <article
                key={item.title}
                className={`flex h-full flex-col overflow-hidden rounded-[16px] border border-line ${
                  index === 0 ? "md:row-span-2" : ""
                } ${index === 3 ? "md:col-span-2" : ""}`}
              >
                <div
                  className={`relative ${
                    index === 0
                      ? "h-64 md:min-h-[280px] md:flex-1"
                      : index === 3
                        ? "h-52"
                        : "h-44"
                  }`}
                >
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    className="object-cover"
                    sizes={index === 3 ? "100vw" : "(min-width: 768px) 50vw, 100vw"}
                  />
                </div>
                <div className="p-5">
                  <div className="flex items-center gap-3">
                    <IconBadge icon={item.icon} />
                    <h3 className="text-xl">{item.title}</h3>
                  </div>
                  <p className="mt-3 text-slate">{item.copy}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-page grid gap-10 lg:grid-cols-2">
          <div>
            <p className="kicker">Product reliability intelligence</p>
            <h2 className="mt-3 text-3xl md:text-4xl">
              After-sales records can improve the next product decision.
            </h2>
            <p className="mt-4 text-slate">
              As cases accumulate, ResolvDeck is designed to help businesses see return
              reasons, repeat faults, batch patterns and warranty expenditure from their
              own records. Insight is drawn from those records and supports operational
              review.
            </p>
          </div>
          <div className="rounded-[16px] border border-line bg-surface p-6">
            <div className="grid gap-3">
              {[
                "Fault reasons from customer cases",
                "Product batches linked to recurring issues",
                "Supplier quality signals from entered records",
                "Repair and warranty cost context",
              ].map((item) => (
                <div key={item} className="rounded-xl bg-lilac/70 px-4 py-3 text-sm font-medium">
                  {item}
                </div>
              ))}
            </div>
            <p className="mt-4 text-sm text-slate">
              These views support operational decisions. They are not a substitute for
              engineering review or statutory obligations.
            </p>
          </div>
        </div>
      </section>

      <section className="section-pad bg-surface">
        <div className="container-page">
          <p className="kicker">Industries</p>
          <h2 className="mt-3 text-3xl md:text-4xl">Built for businesses that already sell and support products.</h2>
          <div className="mt-8 divide-y divide-line rounded-[16px] border border-line">
            {industries.map((item, index) => (
              <div
                key={item.title}
                className="grid items-center gap-3 px-5 py-4 md:grid-cols-[280px_1fr]"
              >
                <div className="flex items-center gap-3">
                  <IconBadge icon={item.icon} tone={index % 2 === 0 ? "violet" : "coral"} />
                  <p className="font-semibold">{item.title}</p>
                </div>
                <p className="text-slate">{item.copy}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaPanel />
    </>
  );
}

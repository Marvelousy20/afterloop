import { CtaPanel } from "@/components/marketing/cta-panel";
import { ButtonLink } from "@/components/ui/button";
import { pricing } from "@/lib/config/pricing";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Pricing",
  description:
    "Proposed ResolvDeck plans for after-sales case volume, reliability analytics and enterprise integrations.",
  path: "/pricing",
});

export default function PricingPage() {
  return (
    <>
      <section className="section-pad">
        <div className="container-page max-w-3xl">
          <p className="kicker">Pricing</p>
          <h1 className="mt-3 text-4xl md:text-5xl">Plans sized to after-sales volume.</h1>
          <p className="mt-5 text-lg text-slate">
            A case is one customer issue tracked through resolution, not each message
            on that case. Additional volume is arranged by quotation. These figures are
            proposed commercial offerings and are confirmed during enquiry.
          </p>
        </div>
      </section>

      <section className="pb-8">
        <div className="container-page grid gap-4 lg:grid-cols-3">
          <PriceCard
            name={pricing.starter.name}
            price={`$${pricing.starter.monthlyUsd}/month`}
            detail={`${pricing.starter.cases} cases`}
            summary={pricing.starter.summary}
            features={pricing.starter.features}
          />
          <PriceCard
            name={pricing.growth.name}
            price={`$${pricing.growth.monthlyUsd}/month`}
            detail={`${pricing.growth.cases} cases`}
            summary={pricing.growth.summary}
            features={pricing.growth.features}
            featured
          />
          <PriceCard
            name={pricing.enterprise.name}
            price="Custom"
            detail="Volume and integrations"
            summary={pricing.enterprise.summary}
            features={pricing.enterprise.features}
          />
        </div>
      </section>

      <section className="section-pad">
        <div className="container-page grid gap-8 md:grid-cols-2">
          <article className="rounded-[16px] border border-line bg-surface p-6">
            <h2 className="text-2xl">What a case includes</h2>
            <p className="mt-3 text-slate">
              One warranty claim, complaint, return, repair, replacement or refund
              request, followed from intake through the recorded resolution. Follow-up
              messages on the same issue stay on that case.
            </p>
          </article>
          <article className="rounded-[16px] border border-line bg-surface p-6">
            <h2 className="text-2xl">Commercial options</h2>
            <p className="mt-3 text-slate">
              Out-of-warranty repair commissions and premium reliability analytics may
              be offered as commercial options and are discussed during enquiry.
            </p>
          </article>
        </div>
      </section>
      <CtaPanel
        title="Discuss the right plan for your case volume."
        copy="Tell us about your products, markets and after-sales workload. We will confirm a commercial arrangement before any subscription begins."
      />
    </>
  );
}

function PriceCard({
  name,
  price,
  detail,
  summary,
  features,
  featured = false,
}: {
  name: string;
  price: string;
  detail: string;
  summary: string;
  features: readonly string[];
  featured?: boolean;
}) {
  return (
    <article
      className={`flex flex-col rounded-[16px] border p-6 ${
        featured ? "border-violet bg-lilac/50" : "border-line bg-surface"
      }`}
    >
      <h2 className="text-2xl">{name}</h2>
      <p className="mt-4 text-3xl font-semibold tabular">{price}</p>
      <p className="mt-1 text-sm text-slate">{detail}</p>
      <p className="mt-4 text-slate">{summary}</p>
      <ul className="mt-5 flex-1 space-y-2 text-sm text-ink">
        {features.map((feature) => (
          <li key={feature}>· {feature}</li>
        ))}
      </ul>
      <div className="mt-6">
        <ButtonLink href="/contact" className="w-full">
          Enquire
        </ButtonLink>
      </div>
    </article>
  );
}

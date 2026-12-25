import Image from "next/image";
import { CtaPanel } from "@/components/marketing/cta-panel";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "About us",
  description:
    "ResolvDeck’s mission is to make after-sales care as thoughtful as the sale itself.",
  path: "/about",
});

const principles = [
  {
    title: "Clarity",
    copy: "Every case should show the issue, the evidence, the policy and the next decision.",
  },
  {
    title: "Consistency",
    copy: "Similar cases should be reviewed against the same records and rules, not informal memory.",
  },
  {
    title: "Accountability",
    copy: "Approvals, escalations and customer updates should remain visible to the business.",
  },
  {
    title: "Human judgement",
    copy: "AI assistance supports routine work. People remain responsible for complex and sensitive decisions.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="section-pad">
        <div className="container-page grid items-center gap-10 lg:grid-cols-2">
          <div>
            <p className="kicker">About us</p>
            <h1 className="mt-3 text-4xl md:text-5xl">
              Make after-sales care as thoughtful as the sale itself.
            </h1>
            <p className="mt-5 text-lg text-slate">
              ResolvDeck is designed to help businesses resolve product issues with
              clarity, consistency and accountability.
            </p>
          </div>
          <div className="relative min-h-[300px] overflow-hidden rounded-[16px]">
            <Image
              src="/images/furniture.jpg"
              alt="Furniture product that may require after-sales care"
              fill
              className="object-cover"
              sizes="(min-width: 1024px) 560px, 100vw"
            />
          </div>
        </div>
      </section>

      <section className="section-pad bg-surface">
        <div className="container-page grid gap-10 md:grid-cols-3">
          <article>
            <h2 className="text-2xl">Why we exist</h2>
            <p className="mt-3 text-slate">
              A damaged delivery or faulty product should not leave customers
              navigating disconnected retailers, repair centres and logistics teams. We
              bring the resolution journey into one coordinated experience.
            </p>
          </article>
          <article>
            <h2 className="text-2xl">Our approach</h2>
            <p className="mt-3 text-slate">
              Combine product and purchase information, policy-guided AI and human
              oversight so routine cases can be handled efficiently and complex
              decisions receive the attention they deserve.
            </p>
          </article>
          <article>
            <h2 className="text-2xl">Our vision</h2>
            <p className="mt-3 text-slate">
              Better customer relationships and more reliable products through
              intelligent after-sales operations worldwide.
            </p>
          </article>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-page">
          <h2 className="text-3xl">Principles</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {principles.map((item) => (
              <article key={item.title} className="rounded-[12px] border border-line bg-surface p-6">
                <h3 className="text-xl">{item.title}</h3>
                <p className="mt-2 text-slate">{item.copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <CtaPanel />
    </>
  );
}

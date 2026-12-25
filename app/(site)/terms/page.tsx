import Link from "next/link";
import { contact } from "@/lib/config/contact";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Terms of Service",
  description:
    "Terms for using the ResolvDeck website, business workspace and customer portal.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <article className="container-page max-w-[720px] py-14">
      <p className="kicker">Terms of Service</p>
      <h1 className="mt-3 text-4xl">Using ResolvDeck</h1>
      <div className="mt-8 space-y-8 text-[17px] leading-8 text-slate">
        <section>
          <h2 className="text-2xl text-ink">Authorized use</h2>
          <p className="mt-3">
            Use this website to learn about ResolvDeck, prepare a business enquiry, keep
            a local workspace, or draft a customer request. Do not use it to access
            another person’s records or to interfere with the service.
          </p>
        </section>
        <section>
          <h2 className="text-2xl text-ink">Accurate records</h2>
          <p className="mt-3">
            Businesses are responsible for the accuracy of product, purchase, policy
            and case information they enter. Customers are responsible for the accuracy
            of request drafts they prepare.
          </p>
        </section>
        <section>
          <h2 className="text-2xl text-ink">Merchant policies and statutory rights</h2>
          <p className="mt-3">
            ResolvDeck is designed to help businesses apply their own warranty and
            return policies. Those policies do not replace statutory consumer rights.
            Nothing on this website guarantees warranty eligibility or a successful
            resolution.
          </p>
        </section>
        <section>
          <h2 className="text-2xl text-ink">AI assistance and human review</h2>
          <p className="mt-3">
            ResolvDeck is designed to use AI for evidence review, verification support,
            recommendations and routine coordination. Complex, disputed, suspicious or
            safety-critical cases require human review. A risk flag is not proof of
            fraud and is not an automatic denial.
          </p>
        </section>
        <section>
          <h2 className="text-2xl text-ink">Third-party fulfilment</h2>
          <p className="mt-3">
            Physical repair, warehousing and logistics are intended to be carried out
            by authorized partners. This website does not book partners, issue carrier
            labels or make payments.
          </p>
        </section>
        <section>
          <h2 className="text-2xl text-ink">Intellectual property</h2>
          <p className="mt-3">
            The ResolvDeck name, visual identity and website content belong to their
            respective owners. You may not copy the product materials for a competing
            service without permission.
          </p>
        </section>
        <section>
          <h2 className="text-2xl text-ink">Acceptable use</h2>
          <p className="mt-3">
            Do not submit unlawful content, attempt to disrupt the website, or use
            draft tools to impersonate a merchant or customer. Do not enter repair
            instructions that would put a person at risk.
          </p>
        </section>
        <section>
          <h2 className="text-2xl text-ink">Commercial terms</h2>
          <p className="mt-3">
            Published prices are proposed offerings. A subscription, case allowance or
            integration applies only when a commercial agreement is confirmed. Enquiry
            does not create a paid account.
          </p>
        </section>
        <section>
          <h2 className="text-2xl text-ink">Contact</h2>
          <p className="mt-3">
            Questions about these terms can be sent to{" "}
            <a className="font-medium text-violet" href={`mailto:${contact.email}`}>
              {contact.email}
            </a>{" "}
            or prepared on the{" "}
            <Link href="/contact" className="font-medium text-violet">
              Contact page
            </Link>
            .
          </p>
        </section>
      </div>
    </article>
  );
}

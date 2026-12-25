import Link from "next/link";
import { contact } from "@/lib/config/contact";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Privacy Policy",
  description:
    "How ResolvDeck handles information entered on this website, including workspace records, portal drafts and contact enquiries.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <article className="container-page max-w-[720px] py-14">
      <p className="kicker">Privacy Policy</p>
      <h1 className="mt-3 text-4xl">How this website handles information</h1>
      <div className="mt-8 space-y-8 text-[17px] leading-8 text-slate">
        <section>
          <h2 className="text-2xl text-ink">Information you provide</h2>
          <p className="mt-3">
            Contact forms may collect your name, business email, company, topic and
            message. The business workspace may collect business details, product
            records, purchase references, policy text and case drafts. The customer
            portal may collect an order reference, contact details, issue type,
            description and selected evidence filenames.
          </p>
        </section>
        <section>
          <h2 className="text-2xl text-ink">How information is used</h2>
          <p className="mt-3">
            Information is used to prepare an enquiry for {contact.email}, keep
            after-sales records in the business workspace on this device, and save a
            customer request draft. It is not used to open a claim with a retailer.
          </p>
        </section>
        <section>
          <h2 className="text-2xl text-ink">Browser and session handling</h2>
          <p className="mt-3">
            Workspace records, portal drafts and prepared enquiry text stay in this
            browser session. Selected photos, videos and PDFs are checked on the
            device. File contents are not uploaded and are not stored after you leave
            the page. Filenames, types and sizes may remain with the draft for the
            current session.
          </p>
        </section>
        <section>
          <h2 className="text-2xl text-ink">Retention and reset</h2>
          <p className="mt-3">
            Session records remain until you reset them in workspace settings, clear
            the portal draft, or the browser session ends. Closing the tab may remove
            session storage, depending on the browser.
          </p>
        </section>
        <section>
          <h2 className="text-2xl text-ink">Hosting and communications</h2>
          <p className="mt-3">
            Records entered in the workspace or customer portal stay on this device
            and are not sent to ResolvDeck as part of those flows. Contact enquiries
            are prepared as an email draft addressed to {contact.email}. This website
            does not deliver those messages.
          </p>
        </section>
        <section>
          <h2 className="text-2xl text-ink">Sharing</h2>
          <p className="mt-3">
            ResolvDeck does not share workspace or portal drafts with repair centres,
            warehouses, logistics partners or merchants from this website. If you email
            an enquiry or copy a request draft, sharing is under your control.
          </p>
        </section>
        <section>
          <h2 className="text-2xl text-ink">Security</h2>
          <p className="mt-3">
            Keep sensitive customer information off shared devices. Anyone using the
            same browser session may be able to see records stored there. Do not treat
            this website as a secure multi-user system.
          </p>
        </section>
        <section>
          <h2 className="text-2xl text-ink">Your choices</h2>
          <p className="mt-3">
            You can review, edit or delete local workspace records, reset the session,
            and choose whether to send an enquiry. For privacy questions, email{" "}
            <a className="font-medium text-violet" href={`mailto:${contact.email}`}>
              {contact.email}
            </a>{" "}
            or use the{" "}
            <Link href="/contact" className="font-medium text-violet">
              Contact page
            </Link>{" "}
            and select the privacy topic.
          </p>
        </section>
      </div>
    </article>
  );
}

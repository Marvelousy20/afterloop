import { ContactForm } from "@/components/marketing/contact-form";
import { contact } from "@/lib/config/contact";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Contact us",
  description:
    "Contact ResolvDeck about sales, integration, support or privacy. Email care@resolvdeck.com or prepare an enquiry for your after-sales operation.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <section className="section-pad">
      <div className="container-page grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <p className="kicker">Contact us</p>
          <h1 className="mt-3 text-4xl md:text-5xl">Tell us how after-sales works in your business.</h1>
          <p className="mt-5 text-lg text-slate">
            Use this form for sales, integration, support or privacy questions.
            Preparing an enquiry opens an email draft to{" "}
            <a className="font-medium text-violet" href={`mailto:${contact.email}`}>
              {contact.email}
            </a>
            . This website does not send the message.
          </p>
          <div className="mt-8 space-y-4">
            {[
              { title: "Sales", copy: "Plans, case volume and commercial options." },
              { title: "Integration", copy: "Purchase records, catalogues and fulfilment partners." },
              { title: "Support", copy: "Questions about workspace or portal use." },
              { title: "Privacy", copy: "Requests about information handled on this website." },
            ].map((item) => (
              <div key={item.title} className="rounded-[12px] border border-line bg-surface p-4">
                <p className="font-semibold">{item.title}</p>
                <p className="text-sm text-slate">{item.copy}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-[16px] border border-line bg-surface p-6">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}

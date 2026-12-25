import Link from "next/link";
import { SetupForm } from "@/components/marketing/setup-form";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Get started",
  description:
    "Set up a local ResolvDeck business workspace or send a commercial enquiry.",
  path: "/get-started",
});

export default function GetStartedPage() {
  return (
    <section className="section-pad">
      <div className="container-page grid gap-10 lg:grid-cols-2">
        <div>
          <p className="kicker">Get started</p>
          <h1 className="mt-3 text-4xl md:text-5xl">Open a business workspace.</h1>
          <p className="mt-5 text-lg text-slate">
            Add your business details to open a workspace on this device. You can then
            record products, policies, purchases and cases. Opening a workspace does
            not create a paid account.
          </p>
          <p className="mt-4 text-slate">
            Prefer a commercial conversation first?{" "}
            <Link href="/contact" className="font-medium text-violet">
              Contact us
            </Link>
            . Customers with a product issue should use the{" "}
            <Link href="/portal" className="font-medium text-violet">
              customer portal
            </Link>
            .
          </p>
        </div>
        <div className="rounded-[16px] border border-line bg-surface p-6">
          <SetupForm />
        </div>
      </div>
    </section>
  );
}

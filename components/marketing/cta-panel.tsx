import { ButtonLink } from "@/components/ui/button";

export function CtaPanel({
  title = "Give every product issue a clear path to resolution.",
  copy = "Set up a business workspace, or tell us how ResolvDeck should fit your after-sales operation.",
}: {
  title?: string;
  copy?: string;
}) {
  return (
    <section className="section-pad">
      <div className="container-page overflow-hidden rounded-[16px] bg-lilac px-6 py-12 md:px-12">
        <div className="max-w-2xl">
          <h2 className="text-3xl text-ink md:text-4xl">{title}</h2>
          <p className="mt-4 text-lg text-slate">{copy}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="/get-started">Get started</ButtonLink>
            <ButtonLink href="/contact" variant="secondary">
              Contact us
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}

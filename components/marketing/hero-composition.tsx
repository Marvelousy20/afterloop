import Image from "next/image";

export function HeroComposition() {
  return (
    <div className="relative">
      <div className="absolute -left-6 top-8 hidden h-40 w-40 rounded-full bg-lilac blur-2xl md:block" />
      <div className="relative overflow-hidden rounded-[16px] border border-line bg-surface shadow-[0_20px_50px_rgba(40,36,56,0.08)]">
        <div className="relative aspect-[4/3]">
          <Image
            src="/images/parcel.jpg"
            alt="Unbranded product carton ready for after-sales handling"
            fill
            priority
            className="object-cover"
            sizes="(min-width: 1024px) 520px, 100vw"
          />
        </div>
        <div className="grid gap-3 p-4 sm:grid-cols-3">
          {[
            { step: "Request", copy: "Issue, receipt and evidence" },
            { step: "Policy review", copy: "Purchase and coverage" },
            { step: "Resolution", copy: "Repair, exchange or refund" },
          ].map((item) => (
            <div key={item.step} className="rounded-xl bg-porcelain px-3 py-3">
              <p className="text-sm font-semibold text-ink">{item.step}</p>
              <p className="mt-1 text-xs text-slate">{item.copy}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="absolute left-4 top-4 hidden w-40 overflow-hidden rounded-xl border border-line bg-surface shadow-lg sm:block">
        <div className="relative h-24">
          <Image
            src="/images/invoice.jpg"
            alt="Hands reviewing purchase paperwork"
            fill
            className="object-cover"
            sizes="160px"
          />
        </div>
        <p className="px-3 py-2 text-xs font-medium text-ink">Purchase record</p>
      </div>
      <div className="absolute -right-3 top-10 hidden w-36 overflow-hidden rounded-xl border border-line bg-surface shadow-lg lg:block">
        <div className="relative h-24">
          <Image
            src="/images/headphones.jpg"
            alt="Consumer electronics product"
            fill
            className="object-cover"
            sizes="144px"
          />
        </div>
        <p className="px-3 py-2 text-xs font-medium text-ink">Product in care</p>
      </div>
    </div>
  );
}

import Link from "next/link";
import { Logo } from "@/components/brand/logo";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Customer portal",
  description:
    "Prepare a product issue draft with order reference, contact details and optional evidence.",
  path: "/portal",
});

export default function PortalLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-porcelain">
      <header className="border-b border-line bg-surface">
        <div className="mx-auto flex w-full max-w-3xl items-center justify-between px-4 py-4">
          <Logo />
          <Link href="/" className="text-sm font-medium text-slate hover:text-ink">
            ResolvDeck home
          </Link>
        </div>
      </header>
      <main id="content" className="mx-auto w-full max-w-3xl px-4 py-8">
        {children}
      </main>
    </div>
  );
}

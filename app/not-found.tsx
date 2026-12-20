import { ButtonLink } from "@/components/ui/button";
import { Logo } from "@/components/brand/logo";

export default function NotFound() {
  return (
    <main id="content" className="container-page flex flex-1 flex-col items-start justify-center py-24">
      <Logo />
      <h1 className="mt-8 text-4xl">This page is not available</h1>
      <p className="mt-3 max-w-lg text-slate">
        The address may be incomplete, or the page may have moved. Return home or
        open the after-sales workspace.
      </p>
      <div className="mt-8 flex gap-3">
        <ButtonLink href="/">Home</ButtonLink>
        <ButtonLink href="/workspace" variant="secondary">
          Business workspace
        </ButtonLink>
      </div>
    </main>
  );
}

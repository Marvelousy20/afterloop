import Link from "next/link";
import { site } from "@/lib/config/site";

export function LogoMark({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden="true"
    >
      <rect width="40" height="40" rx="12" fill="#6554C0" />
      <path
        d="M27.8 14.2a9.2 9.2 0 1 0 1.4 8.4"
        stroke="white"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M27.6 11.6v5.4h-5.3"
        stroke="#E89B83"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M15.2 20.4 18 23.1l6.2-6.4"
        stroke="white"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Logo({ href = "/" }: { href?: string }) {
  return (
    <Link href={href} className="inline-flex items-center gap-2.5 text-ink">
      <LogoMark />
      <span className="display text-lg tracking-tight">{site.name}</span>
    </Link>
  );
}

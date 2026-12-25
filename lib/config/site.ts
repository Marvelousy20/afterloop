export const site = {
  name: "ResolvDeck",
  tagline: "The sale is just the beginning.",
  description:
    "AI-powered after-sales management for warranty claims, product returns, repairs, replacements and refunds.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  locale: "en",
} as const;

export const navItems = [
  { href: "/platform", label: "Platform" },
  { href: "/how-it-works", label: "How it works" },
  { href: "/pricing", label: "Pricing" },
  { href: "/about", label: "Company" },
] as const;

export const footerNav = {
  product: [
    { href: "/platform", label: "Platform" },
    { href: "/how-it-works", label: "How it works" },
    { href: "/pricing", label: "Pricing" },
    { href: "/portal", label: "Customer portal" },
    { href: "/workspace", label: "Business workspace" },
  ],
  company: [
    { href: "/about", label: "About us" },
    { href: "/contact", label: "Contact us" },
    { href: "/get-started", label: "Get started" },
  ],
  legal: [
    { href: "/privacy", label: "Privacy Policy" },
    { href: "/terms", label: "Terms of Service" },
  ],
} as const;

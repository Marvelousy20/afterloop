"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Boxes,
  ChartNoAxesColumn,
  FolderKanban,
  LayoutDashboard,
  Menu,
  Settings,
  X,
} from "lucide-react";
import { useState } from "react";
import { Logo } from "@/components/brand/logo";
import { ButtonLink } from "@/components/ui/button";
import { useWorkspace } from "@/components/workspace/workspace-provider";

const links = [
  { href: "/workspace", label: "Overview", icon: LayoutDashboard },
  { href: "/workspace/cases", label: "Cases", icon: FolderKanban },
  { href: "/workspace/products", label: "Products & policies", icon: Boxes },
  { href: "/workspace/reliability", label: "Reliability", icon: ChartNoAxesColumn },
  { href: "/workspace/settings", label: "Settings", icon: Settings },
];

export function WorkspaceShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { business, ready } = useWorkspace();
  const [open, setOpen] = useState(false);

  if (!ready) {
    return <div className="p-8 text-sm text-slate">Loading workspace…</div>;
  }

  if (!business) {
    return (
      <div className="container-page py-16">
        <Logo href="/" />
        <h1 className="mt-8 text-3xl">Set up your workspace first</h1>
        <p className="mt-3 max-w-xl text-slate">
          Add your business details to start recording products, policies and cases on
          this device.
        </p>
        <div className="mt-6">
          <ButtonLink href="/get-started">Get started</ButtonLink>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-porcelain lg:grid lg:grid-cols-[248px_1fr]">
      <aside className="border-b border-line bg-surface lg:border-b-0 lg:border-r">
        <div className="flex items-center justify-between px-4 py-4">
          <Logo href="/" />
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-line lg:hidden"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            <span className="sr-only">Workspace menu</span>
          </button>
        </div>
        <nav
          className={`${open ? "block" : "hidden"} space-y-1 px-3 pb-4 lg:block`}
          aria-label="Workspace"
        >
          {links.map((item) => {
            const active =
              item.href === "/workspace"
                ? pathname === "/workspace"
                : pathname.startsWith(item.href);
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={`flex min-h-11 items-center gap-3 rounded-xl px-3 text-sm font-medium ${
                  active ? "bg-lilac text-violet" : "text-slate hover:bg-porcelain hover:text-ink"
                }`}
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
                {item.label}
              </Link>
            );
          })}
        </nav>
      </aside>
      <div>
        <div className="flex items-center justify-between border-b border-line bg-surface px-4 py-3 lg:px-8">
          <div>
            <p className="text-sm text-slate">Business workspace</p>
            <p className="font-semibold">{business.name}</p>
          </div>
          <ButtonLink href="/portal" variant="secondary">
            Customer portal
          </ButtonLink>
        </div>
        <div id="content" className="px-4 py-6 lg:px-8">
          {children}
        </div>
      </div>
    </div>
  );
}

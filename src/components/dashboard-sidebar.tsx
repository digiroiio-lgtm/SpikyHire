"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/dashboard", label: "Overview" },
  { href: "/screenings", label: "Screenings" },
  { href: "/screenings/new", label: "Create" },
  { href: "/dashboard/candidates", label: "Candidates" },
  { href: "/dashboard/billing", label: "Billing" },
  { href: "/dashboard/settings", label: "Settings" },
];

export function DashboardSidebar() {
  const pathname = usePathname();
  return (
    <nav className="space-y-2 text-sm">
      {links.map((link) => {
        const active = pathname?.startsWith(link.href);
        return (
          <Link
            key={link.href}
            href={link.href}
            className={`flex items-center justify-between rounded-2xl px-3 py-2 transition ${active ? "bg-white/15 text-white" : "text-slate-300 hover:bg-white/10"}`}
          >
            {link.label}
          </Link>
        );
      })}
    </nav>
  );
}

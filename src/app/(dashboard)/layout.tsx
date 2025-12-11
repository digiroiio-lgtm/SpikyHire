import type { ReactNode } from "react";
import Link from "next/link";
import { requireUser } from "@/lib/auth/session";
import { SignOutButton } from "@/components/sign-out-button";
import { DashboardSidebar } from "@/components/dashboard-sidebar";

export default async function DashboardLayout({ children }: { children: ReactNode }) {
  const { user } = await requireUser();

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <header className="border-b border-white/5 bg-black/30">
        <div className="container flex items-center justify-between py-4">
          <Link href="/dashboard" className="text-lg font-semibold">
            SpikyTalent Workspace
          </Link>
          <div className="flex items-center gap-3 text-sm text-slate-300">
            {user.email}
            <SignOutButton />
          </div>
        </div>
      </header>
      <div className="container flex flex-col gap-6 py-10 lg:flex-row">
        <aside className="w-full rounded-3xl border border-white/10 bg-white/5 p-4 lg:max-w-xs">
          <DashboardSidebar />
        </aside>
        <main className="flex-1 space-y-6">{children}</main>
      </div>
    </div>
  );
}

import type { ReactNode } from "react";

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-950 p-8 text-white">
      <div className="w-full max-w-lg rounded-3xl border border-white/10 bg-slate-900/60 p-10 shadow-soft">
        {children}
      </div>
    </div>
  );
}

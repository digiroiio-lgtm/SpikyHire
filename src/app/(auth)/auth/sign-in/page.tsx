import { redirect } from "next/navigation";
import type { Provider } from "@supabase/supabase-js";
import { Button } from "@/components/ui/button";
import { createSupabaseServerClient } from "@/lib/supabase/server";

async function requestMagicLink(formData: FormData) {
  "use server";
  const email = formData.get("email")?.toString();
  if (!email) {
    redirect("/auth/sign-in?error=missing-email");
  }
  const supabase = await createSupabaseServerClient();
  const redirectTo = `${process.env.NEXT_PUBLIC_APP_URL}/auth/callback`;
  const { error } = await supabase.auth.signInWithOtp({
    email,
    options: {
      emailRedirectTo: redirectTo,
    },
  });
  if (error) {
    redirect(`/auth/sign-in?error=${encodeURIComponent(error.message)}`);
  }
  redirect("/auth/sign-in?sent=1");
}

async function signInWithOAuth(formData: FormData) {
  "use server";
  const provider = formData.get("provider")?.toString() as Provider;
  if (!provider) {
    redirect("/auth/sign-in?error=missing-provider");
  }
  const supabase = await createSupabaseServerClient();
  const redirectTo = `${process.env.NEXT_PUBLIC_APP_URL}/auth/callback`;
  const { data, error } = await supabase.auth.signInWithOAuth({
    provider,
    options: { redirectTo },
  });
  if (error || !data?.url) {
    redirect(`/auth/sign-in?error=${encodeURIComponent(error?.message ?? "oauth-error")}`);
  }
  redirect(data.url);
}

export default async function SignInPage({ searchParams }: { searchParams: Promise<Record<string, string | string[]>> }) {
  const { sent, error } = await searchParams;

  return (
    <div className="space-y-6">
      <div className="space-y-2 text-center">
        <p className="text-sm uppercase tracking-[0.4em] text-slate-400">Login</p>
        <h1 className="text-3xl font-semibold text-white">Access your SpikyTalent workspace</h1>
      </div>
      <form action={requestMagicLink} className="space-y-4">
        <label className="text-sm text-slate-300">
          Work email
          <input
            name="email"
            type="email"
            required
            placeholder="you@studio.com"
            className="mt-2 w-full rounded-2xl border border-white/10 bg-black/40 p-3 text-base text-white"
          />
        </label>
        <Button type="submit" glow className="w-full">
          Send magic link
        </Button>
      </form>
      <div className="space-y-3">
        <form action={signInWithOAuth}>
          <input type="hidden" name="provider" value="google" />
          <Button type="submit" variant="outline" className="w-full">
            Continue with Google
          </Button>
        </form>
        <form action={signInWithOAuth}>
          <input type="hidden" name="provider" value="github" />
          <Button type="submit" variant="outline" className="w-full">
            Continue with GitHub
          </Button>
        </form>
      </div>
      {sent && (
        <p className="rounded-2xl border border-success/30 bg-success/20 p-3 text-sm text-success">
          Magic link sent. Check your inbox to continue.
        </p>
      )}
      {error && (
        <p className="rounded-2xl border border-danger/30 bg-danger/20 p-3 text-sm text-danger">
          Something went wrong. {Array.isArray(error) ? error.join(", ") : error}
        </p>
      )}
    </div>
  );
}

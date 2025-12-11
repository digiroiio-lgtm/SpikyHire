import { pricingPlans } from "@/config/site";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";

export const metadata = {
  title: "Pricing | SpikyTalent Candidate Screener",
  description: "Choose a Stripe-backed plan that enforces candidate credits across your workspace.",
};

export default function PricingPage() {
  return (
    <div className="container space-y-12 py-20 text-white">
      <div className="text-center">
        <p className="text-sm uppercase tracking-[0.4em] text-slate-400">Pricing</p>
        <h1 className="mt-4 text-4xl font-semibold">Stripe-powered plans built for modern hiring pods</h1>
        <p className="mt-3 text-lg text-slate-300">
          Every plan includes Supabase auth, Prisma persistence, and AI-powered scoring credits.
        </p>
      </div>
      <div className="grid gap-8 lg:grid-cols-3">
        {pricingPlans.map((plan) => (
          <Card key={plan.name} className="flex flex-col border-white/10 bg-white/5">
            <CardHeader>
              <CardTitle className="text-white">{plan.name}</CardTitle>
              <p className="text-4xl font-semibold text-white">
                ${plan.price}
                <span className="text-base font-normal text-slate-400">/mo</span>
              </p>
              <CardDescription className="text-slate-200">
                {plan.description}
              </CardDescription>
            </CardHeader>
            <CardContent className="mt-auto space-y-4 text-sm text-slate-200">
              <p>
                Candidate quota: <strong>{plan.quota}</strong>
              </p>
              <ul className="space-y-2">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-brand" />
                    {feature}
                  </li>
                ))}
              </ul>
              <Button className="w-full" asChild>
                <Link href="/auth/sign-in">Start free</Link>
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

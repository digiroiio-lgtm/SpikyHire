import { pricingPlans } from "@/config/site";
import { requireUser } from "@/lib/auth/session";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { createCheckoutSessionAction, openPortalAction } from "@/lib/actions/billing";

export default async function BillingPage({ searchParams }: { searchParams: Record<string, string | string[]> }) {
  const { user } = await requireUser();
  return (
    <div className="space-y-8">
      <Card>
        <CardHeader>
          <CardTitle className="text-white">Current plan</CardTitle>
          <CardDescription>Stripe billing is synchronized with your Prisma workspace.</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-4 text-white md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-2xl font-semibold capitalize">{user.plan}</p>
            <p className="text-sm text-slate-300">{user.credits} credits remaining</p>
          </div>
          <form action={openPortalAction}>
            <Button type="submit" variant="outline">
              Open customer portal
            </Button>
          </form>
        </CardContent>
      </Card>
      {searchParams?.success && (
        <p className="rounded-2xl border border-success/30 bg-success/10 p-3 text-sm text-success">
          Payment confirmed. Credits will refresh shortly.
        </p>
      )}
      <div className="grid gap-6 lg:grid-cols-3">
        {pricingPlans.map((plan) => (
          <Card key={plan.name} className="flex flex-col border-white/10 bg-white/5">
            <CardHeader>
              <CardTitle className="text-white">{plan.name}</CardTitle>
              <p className="text-3xl font-semibold text-white">${plan.price}</p>
              <CardDescription className="text-slate-200">{plan.description}</CardDescription>
            </CardHeader>
            <CardContent className="mt-auto">
              <form action={createCheckoutSessionAction} className="space-y-4">
                <input type="hidden" name="plan" value={plan.name.toLowerCase()} />
                <Button type="submit" className="w-full">
                  Switch to {plan.name}
                </Button>
              </form>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

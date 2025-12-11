import { redirect } from "next/navigation";
import { requireUser } from "@/lib/auth/session";
import { stripe } from "@/lib/stripe";

const priceMap: Record<string, string | undefined> = {
  starter: process.env.STRIPE_STARTER_PRICE_ID,
  growth: process.env.STRIPE_GROWTH_PRICE_ID,
  scale: process.env.STRIPE_SCALE_PRICE_ID,
};

export async function createCheckoutSessionAction(formData: FormData) {
  "use server";
  const plan = formData.get("plan")?.toString();
  if (!plan || !priceMap[plan]) {
    throw new Error("Invalid plan");
  }
  const { user } = await requireUser();

  if (!stripe) {
    throw new Error("Stripe is not configured");
  }

  const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";
  const session = await stripe.checkout.sessions.create({
    mode: "subscription",
    success_url: `${appUrl}/dashboard/billing?success=1`,
    cancel_url: `${appUrl}/dashboard/billing?cancelled=1`,
    customer_email: user.email,
    metadata: { plan },
    line_items: [
      {
        price: priceMap[plan],
        quantity: 1,
      },
    ],
  });

  if (!session.url) {
    throw new Error("Unable to start checkout");
  }

  redirect(session.url);
}

export async function openPortalAction() {
  "use server";
  const portalUrl = process.env.STRIPE_CUSTOMER_PORTAL_URL;
  if (!portalUrl) {
    throw new Error("Portal not configured");
  }
  redirect(portalUrl);
}
